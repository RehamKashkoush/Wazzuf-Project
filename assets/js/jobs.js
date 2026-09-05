document.addEventListener("DOMContentLoaded", function () {
  wzJobsInit();
});

var WZ_PAGE_SIZE = 6;
var wzJobsState = { page: 1 };

function wzJobsInit() {
  var list = document.querySelector("[data-jobs-list]");
  if (!list) return;

  var params = new URLSearchParams(window.location.search);
  var searchInput = document.querySelector("[data-jobs-search]");
  var sortSelect = document.querySelector("[data-jobs-sort]");
  var typeBoxes = document.querySelectorAll("[data-filter-type]");
  var levelRadios = document.querySelectorAll("[data-filter-level]");
  var categorySelect = document.querySelector("[data-filter-category]");
  var clearBtn = document.querySelector("[data-filter-clear]");

  if (params.get("q") && searchInput) searchInput.value = params.get("q");
  if (params.get("category") && categorySelect)
    categorySelect.value = params.get("category");

  function render() {
    var jobs = wzFilterJobs({
      q: searchInput ? searchInput.value : "",
      types: Array.from(typeBoxes)
        .filter(function (b) {
          return b.checked;
        })
        .map(function (b) {
          return b.value;
        }),
      level: (
        Array.from(levelRadios).find(function (r) {
          return r.checked;
        }) || {}
      ).value,
      category: categorySelect ? categorySelect.value : "",
      sort: sortSelect ? sortSelect.value : "newest",
    });

    var totalPages = Math.max(1, Math.ceil(jobs.length / WZ_PAGE_SIZE));
    if (wzJobsState.page > totalPages) wzJobsState.page = totalPages;
    var start = (wzJobsState.page - 1) * WZ_PAGE_SIZE;
    var pageJobs = jobs.slice(start, start + WZ_PAGE_SIZE);

    var countEl = document.querySelector("[data-jobs-count]");
    if (countEl)
      countEl.textContent =
        jobs.length + (jobs.length === 1 ? " job found" : " jobs found");

    if (pageJobs.length === 0) {
      list.innerHTML =
        '<div class="empty-state">' +
        '<div class="icon-wrap"><svg class="icon"><use href="#i-search"/></svg></div>' +
        "<h3>No jobs match your filters</h3>" +
        "<p>Try clearing a filter or searching a different keyword.</p>" +
        "</div>";
    } else {
      list.innerHTML = pageJobs.map(wzJobCardHTML).join("");
      wzWireBookmarkButtons(list);
    }
    wzRenderPagination(totalPages);
  }

  function wzRenderPagination(totalPages) {
    var pager = document.querySelector("[data-pagination]");
    if (!pager) return;
    if (totalPages <= 1) {
      pager.innerHTML = "";
      return;
    }
    var html = "";
    for (var p = 1; p <= totalPages; p++) {
      html +=
        '<button class="page-btn' +
        (p === wzJobsState.page ? " active" : "") +
        '" data-page="' +
        p +
        '">' +
        p +
        "</button>";
    }
    pager.innerHTML = html;
    pager.querySelectorAll("[data-page]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        wzJobsState.page = parseInt(btn.getAttribute("data-page"), 10);
        render();
        list.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  [searchInput, sortSelect, categorySelect].forEach(function (el) {
    if (el)
      el.addEventListener("input", function () {
        wzJobsState.page = 1;
        render();
      });
  });
  typeBoxes.forEach(function (b) {
    b.addEventListener("change", function () {
      wzJobsState.page = 1;
      render();
    });
  });
  levelRadios.forEach(function (r) {
    r.addEventListener("change", function () {
      wzJobsState.page = 1;
      render();
    });
  });
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      typeBoxes.forEach(function (b) {
        b.checked = false;
      });
      levelRadios.forEach(function (r) {
        r.checked = false;
      });
      if (categorySelect) categorySelect.value = "";
      if (searchInput) searchInput.value = "";
      wzJobsState.page = 1;
      render();
    });
  }

  render();
}

function wzFilterJobs(opts) {
  var jobs = WAZZUF_JOBS.filter(function (job) {
    if (opts.q) {
      var q = opts.q.toLowerCase();
      var haystack = (
        job.title +
        " " +
        job.company +
        " " +
        job.location
      ).toLowerCase();
      if (haystack.indexOf(q) === -1) return false;
    }
    if (opts.types && opts.types.length && opts.types.indexOf(job.type) === -1)
      return false;
    if (opts.level && job.level !== opts.level) return false;
    if (opts.category && job.category !== opts.category) return false;
    return true;
  });
  jobs.sort(function (a, b) {
    return opts.sort === "oldest" ? a.posted - b.posted : b.posted - a.posted;
  });
  return jobs;
}
