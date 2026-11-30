define([], function () {
    "use strict";

    function WmcSoundEffects() {

        let self = this;

        self.name = 'WMC Sound Effects';
        self.type = 'soundeffects';
        self.id = 'wmcsoundeffects';
    }

    WmcSoundEffects.prototype.getEffects = function () {
        return {
            navigation: 'FOCUS_A.mp3',
            error: 'ERROR_A.mp3',
            select: 'SELECT_A.mp3',
            miniselect: 'MINISELECT_A.mp3',
            question: 'QUESTION.mp3',
            recording: 'RECORDINGSTARTED_A.mp3'
        };
    };

    return WmcSoundEffects;
});