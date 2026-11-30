define([], function () {
    "use strict";

    let cnt = 0;

    function WindowsSoundEffects() {

        let self = this;

        self.name = 'Windows Sound Effects';
        self.type = 'soundeffects';
        self.id = 'windowssoundeffects';
    }

    WindowsSoundEffects.prototype.getEffects = function () {

        const idx = cnt++ % 5;

        return {
            navigation: 'Focus' + idx + '.mp3',
            error: 'GoBack.mp3',
            select: 'Show.mp3',
            miniselect: 'Invoke.mp3',
            question: 'Hide.mp3',
            recording: 'RecordingStarted.mp3'
        };
    };

    return WindowsSoundEffects;
});