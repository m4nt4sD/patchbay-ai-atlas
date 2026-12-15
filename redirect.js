// Sends old Patchbay links to the new address. The destination is fixed in this file; only the query string and
// the #fragment (the app's routes, e.g. #/wiring?focus=agent-claude-code) are carried over, so this cannot be
// used to send anyone to another site.
(function () {
  var target = 'https://hiprex-labs.github.io/patchbay/';
  var hash = location.hash || '';
  var search = location.search || '';
  location.replace(target + search + hash);
})();
