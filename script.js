
// Shared JavaScript for the AI Sports website.

// Wait until the page has loaded before running Materialize features.
document.addEventListener('DOMContentLoaded', function () {

    // Initialize the mobile navigation menu.
    var sidenavElements = document.querySelectorAll('.sidenav');
    M.Sidenav.init(sidenavElements);

    // REQUIRED JAVASCRIPT:
    // Initialize the Home page slideshow with four images.
    var sliderElements = document.querySelectorAll('.slider');

    M.Slider.init(sliderElements, {
        indicators: true,
        interval: 4000,
        height: 400,
        duration: 500
    });

    // Initialize the FAQ collapsible component.
    var collapsibleElements = document.querySelectorAll('.collapsible');
    M.Collapsible.init(collapsibleElements);

    // REQUIRED ADDITIONAL JAVASCRIPT FEATURE:
    // Initialize Materialize tabs on the Information page.
    var tabElements = document.querySelectorAll('.tabs');
    M.Tabs.init(tabElements);

    // REQUIRED ADDITIONAL JAVASCRIPT FEATURE:
    // Initialize the Materialize modal on the Information page.
    var modalElements = document.querySelectorAll('.modal');
    M.Modal.init(modalElements);

    // Initialize the dropdown on the Contact Us page.
    var selectElements = document.querySelectorAll('select');
    M.FormSelect.init(selectElements);

});

