const cucumberConfig = {
    paths: [
        'test/UI/features/**/*.feature',
        'test/API/features/**/*.feature'
    ],
    require: [
        'test/UI/steps/**/*.ts',
        'test/API/steps/**/*.ts',
        'test/UI/hooks/**/*.ts',
        'test/API/hooks/**/*.ts',
        'config/**/*.ts'
    ],
    format: [
        'progress',
        'json:reports/cucumber-report.json',
        'html:reports/cucumber-report.html'
    ],
    parallel: Number(process.env.CUCUMBER_WORKERS || 1),
    tags: process.env.CUCUMBER_TAGS || '',
    retry: Number(process.env.CUCUMBER_RETRY || 1),
    publishQuiet: true
};

module.exports = cucumberConfig;
