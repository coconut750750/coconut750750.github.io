// Detail panel for the games page. Put `game-dialog` on a <dialog> inside the
// portfolio controller; it adds showInfo(project) and closeInfo() to the scope
// and exposes the chosen game to the template as `selected`.
angular.module('portfolio').directive('gameDialog', function() {
    return {
        restrict: 'A',
        link: function(scope, element) {
            var dialog = element[0];

            scope.showInfo = function(project) {
                scope.selected = project;
                dialog.showModal();
            };

            scope.closeInfo = function() {
                dialog.close();
            };

            // A click on the backdrop lands on the <dialog> itself, not its contents.
            dialog.addEventListener('click', function(event) {
                if (event.target === dialog) dialog.close();
            });
        }
    };
});
