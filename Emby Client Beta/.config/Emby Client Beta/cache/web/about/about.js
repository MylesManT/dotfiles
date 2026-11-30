/* jshint module: true */
import globalize from 'globalize';
import TabbedSettingsView from 'tabbedSettingsView';

// MM Comment1

function getTabs() {

    return [
        {
            name: globalize.translate('AppAbout'),
            id: 'about'
        },
        {
            name: globalize.translate('Log_Files'),
            id: 'logs'
        },
        {
            name: globalize.translate('Beta_Experiments'),
            id: 'betaexperiments',
            enabled: window.BetaExperimentsHost.hasAnyFeatures()
        }];
}

function AboutView(view, params) {

    TabbedSettingsView.apply(this, arguments);
}

Object.assign(AboutView.prototype, TabbedSettingsView.prototype);

AboutView.prototype.getTabs = getTabs;

AboutView.prototype.loadTabController = function (id) {

    switch (id) {

        case 'logs':
            return Emby.importModule('./about/logfiles.js');
        case 'betaexperiments':
            return Emby.importModule('./about/betaexperiments.js');
        default:
            return Emby.importModule('./about/abouttab.js');
    }

};

////AboutView.prototype.getTabControllerOptions = function (id) {

////    let options = TabbedSettingsView.prototype.getTabControllerOptions.apply(this, arguments);

////    options.mode = 'download';
////    options.localDownload = true;
////    options.userId = this.getApiClient().getCurrentUserId();

////    return options;
////};

AboutView.prototype.destroy = function () {

    TabbedSettingsView.prototype.destroy.apply(this, arguments);

    this.apiClient = null;
};

export default AboutView;