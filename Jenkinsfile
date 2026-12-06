pipeline {
   agent any

    options {
        skipDefaultCheckout(true)
        timeout(time: 15, unit: 'MINUTES')
    }

    environment {
        CI = 'true'
    }

    parameters {
        choice(
            name: 'TEST_SUITE',
            choices: ['UI', 'API', 'ALL', 'CUSTOM'],
            description: 'Select the Playwright test suite'
        )
        string(
            name: 'CUSTOM_GREP',
            defaultValue: '@regression',
            description: 'Playwright grep pattern used when TEST_SUITE is CUSTOM'
        )
        choice(
            name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit'],
            description: 'Browser project to run'
        )
        choice(
            name: 'RUN_MODE',
            choices: ['headless', 'headed'],
            description: 'Run browser headless or headed'
        )
        string(
            name: 'SHARD_COUNT',
            defaultValue: '2',
            description: 'Number of parallel Playwright shards'
        )
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Playwright Docker Image') {
            steps {
                withEnv(["PLAYWRIGHT_IMAGE=playwright-ts-5x:${env.BUILD_NUMBER}"]) {
                    bat 'docker build --file dockerfile --tag "%PLAYWRIGHT_IMAGE%" .'
                }
            }
        }

        stage('Prepare Shard Reports') {
            steps {
                bat '''
                    for %%D in (blob-reports playwright-report test-results junit-results allure-results) do if exist "%%D" rmdir /S /Q "%%D"
                    mkdir playwright-report
                    mkdir test-results
                    mkdir junit-results
                    mkdir allure-results
                    mkdir blob-reports
                '''
            }
        }

        stage('Run Playwright Tests') {
            steps {
                script {
                    def shardCountText = params.SHARD_COUNT?.trim()
                    if (!(shardCountText ==~ /^[1-9][0-9]*$/)) {
                        error('SHARD_COUNT must be a positive integer.')
                    }

                    def grepPattern
                    switch (params.TEST_SUITE) {
                        case 'UI':
                            grepPattern = '@regression'
                            break
                        case 'API':
                            grepPattern = '@api|@smokeapi|@smokeai'
                            break
                        case 'ALL':
                            grepPattern = '.*'
                            break
                        case 'CUSTOM':
                            grepPattern = params.CUSTOM_GREP?.trim()
                            if (!grepPattern) {
                                error('CUSTOM_GREP cannot be empty when TEST_SUITE is CUSTOM.')
                            }
                            break
                        default:
                            error("Unsupported test suite: ${params.TEST_SUITE}")
                    }

                    int shardCount = shardCountText.toInteger()
                    def shardStages = [:]
                    for (int shardIndex = 1; shardIndex <= shardCount; shardIndex++) {
                        def currentShard = shardIndex
                        shardStages["Shard ${currentShard} of ${shardCount}"] = {
                            stage("Shard ${currentShard} of ${shardCount}") {
                                withEnv([
                                    "PLAYWRIGHT_IMAGE=playwright-ts-5x:${env.BUILD_NUMBER}",
                                    "TEST_GREP=${grepPattern}",
                                    "PLAYWRIGHT_BROWSER=${params.BROWSER}",
                                    "PLAYWRIGHT_MODE=${params.RUN_MODE}",
                                    "PLAYWRIGHT_HTML_OUTPUT_DIR=/tmp/pw-output/playwright-report/shard-${currentShard}",
                                    "PLAYWRIGHT_JUNIT_OUTPUT_FILE=/tmp/pw-output/junit-results/shard-${currentShard}.xml",
                                    "ALLURE_RESULTS_DIR=/tmp/pw-output/allure-results/shard-${currentShard}",
                                    "PLAYWRIGHT_BLOB_OUTPUT_DIR=/tmp/pw-output/blob-reports/shard-${currentShard}",
                                    "CURRENT_SHARD=${currentShard}",
                                    "SHARD_COUNT=${shardCount}",
                                    "CONTAINER_NAME=pw-${env.BUILD_NUMBER}-shard-${currentShard}"
                                ]) {
                                    bat '''
                                        docker rm -f "%CONTAINER_NAME%" >nul 2>nul
                                        if /I "%PLAYWRIGHT_MODE%"=="headed" (
                                            docker create --name "%CONTAINER_NAME%" -e CI=true -e TEST_GREP="%TEST_GREP%" -e PLAYWRIGHT_BROWSER="%PLAYWRIGHT_BROWSER%" -e PLAYWRIGHT_MODE="%PLAYWRIGHT_MODE%" -e PLAYWRIGHT_HTML_OUTPUT_DIR="%PLAYWRIGHT_HTML_OUTPUT_DIR%" -e PLAYWRIGHT_JUNIT_OUTPUT_FILE="%PLAYWRIGHT_JUNIT_OUTPUT_FILE%" -e ALLURE_RESULTS_DIR="%ALLURE_RESULTS_DIR%" -e PLAYWRIGHT_BLOB_OUTPUT_DIR="%PLAYWRIGHT_BLOB_OUTPUT_DIR%" "%PLAYWRIGHT_IMAGE%" xvfb-run -a npx playwright test --grep "%TEST_GREP%" --project="%PLAYWRIGHT_BROWSER%" --shard="%CURRENT_SHARD%/%SHARD_COUNT%" --output="/tmp/pw-output/test-results/shard-%CURRENT_SHARD%" --headed
                                        ) else (
                                            docker create --name "%CONTAINER_NAME%" -e CI=true -e TEST_GREP="%TEST_GREP%" -e PLAYWRIGHT_BROWSER="%PLAYWRIGHT_BROWSER%" -e PLAYWRIGHT_MODE="%PLAYWRIGHT_MODE%" -e PLAYWRIGHT_HTML_OUTPUT_DIR="%PLAYWRIGHT_HTML_OUTPUT_DIR%" -e PLAYWRIGHT_JUNIT_OUTPUT_FILE="%PLAYWRIGHT_JUNIT_OUTPUT_FILE%" -e ALLURE_RESULTS_DIR="%ALLURE_RESULTS_DIR%" -e PLAYWRIGHT_BLOB_OUTPUT_DIR="%PLAYWRIGHT_BLOB_OUTPUT_DIR%" "%PLAYWRIGHT_IMAGE%" npx playwright test --grep "%TEST_GREP%" --project="%PLAYWRIGHT_BROWSER%" --shard="%CURRENT_SHARD%/%SHARD_COUNT%" --output="/tmp/pw-output/test-results/shard-%CURRENT_SHARD%"
                                        )
                                        if errorlevel 1 exit /b %ERRORLEVEL%
                                        docker start -a "%CONTAINER_NAME%"
                                        set "TEST_EXIT=%ERRORLEVEL%"
                                        docker cp "%CONTAINER_NAME%:/tmp/pw-output/." "%WORKSPACE%"
                                        set "COPY_EXIT=%ERRORLEVEL%"
                                        docker rm "%CONTAINER_NAME%" >nul
                                        if not "%COPY_EXIT%"=="0" exit /b %COPY_EXIT%
                                        exit /b %TEST_EXIT%
                                    '''
                                }
                            }
                        }
                    }

                    catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                        parallel shardStages
                    }
                }
            }
        }

        stage('Merge Shard Reports') {
            steps {
                script {
                    int shardCount = params.SHARD_COUNT.trim().toInteger()
                    withEnv([
                        "SHARD_COUNT=${shardCount}",
                        "PLAYWRIGHT_IMAGE=playwright-ts-5x:${env.BUILD_NUMBER}"
                    ]) {
                        bat '''
                        setlocal EnableDelayedExpansion
                        if not exist "blob-reports\\merged-input" mkdir "blob-reports\\merged-input"
                        for /L %%S in (1,1,%SHARD_COUNT%) do if exist "blob-reports\\shard-%%S\\*.zip" copy /Y "blob-reports\\shard-%%S\\*.zip" "blob-reports\\merged-input\\" >nul
                        if exist "blob-reports\\merged-input\\*.zip" (
                            set "MERGE_CONTAINER=pw-%BUILD_NUMBER%-merge"
                            docker rm -f "!MERGE_CONTAINER!" >nul 2>nul
                            docker create --name "!MERGE_CONTAINER!" -e PLAYWRIGHT_HTML_OUTPUT_DIR=/tmp/pw-output/playwright-report/merged "%PLAYWRIGHT_IMAGE%" npx playwright merge-reports --reporter html --config=playwright.config.ts /tmp/pw-output/blob-reports/merged-input
                            if errorlevel 1 exit /b !ERRORLEVEL!
                            for %%F in ("blob-reports\\merged-input\\*.zip") do docker cp "%%~fF" "!MERGE_CONTAINER!:/tmp/pw-output/blob-reports/merged-input/"
                            if errorlevel 1 (
                                docker rm -f "!MERGE_CONTAINER!" >nul
                                exit /b !ERRORLEVEL!
                            )
                            docker start -a "!MERGE_CONTAINER!"
                            set "MERGE_EXIT=!ERRORLEVEL!"
                            if not exist "%WORKSPACE%\\playwright-report" mkdir "%WORKSPACE%\\playwright-report"
                            docker cp "!MERGE_CONTAINER!:/tmp/pw-output/playwright-report/merged/." "%WORKSPACE%\\playwright-report"
                            set "COPY_EXIT=!ERRORLEVEL!"
                            docker rm "!MERGE_CONTAINER!" >nul
                            if not "!COPY_EXIT!"=="0" exit /b !COPY_EXIT!
                            exit /b !MERGE_EXIT!
                            ) else (
                                echo No Playwright blob reports were generated; skipping report merge.
                            )
                        '''
                    }
                }
            }
        }

        stage('Post Actions') {
            steps {
                script {
                    try {
                        int shardCount = params.SHARD_COUNT.trim().toInteger()
                        junit testResults: 'junit-results/**/*.xml', allowEmptyResults: true
                        archiveArtifacts(
                            artifacts: 'playwright-report/**, test-results/**, junit-results/**, allure-results/**, blob-reports/**',
                            allowEmptyArchive: true
                        )

                        def allureResults = (1..shardCount).collect { shard ->
                            [path: "allure-results/shard-${shard}"]
                        }
                        allure includeProperties: false, results: allureResults
                    } finally {
                        bat '''
                            if exist allure-results rmdir /S /Q allure-results
                        '''
                    }
                }
            }
        }

        stage('Email Notifications') {
            steps {
                emailext(
                    to:'knareshtr@gmail.com',
                    subject: "${currentBuild.currentResult}: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                    body: """Build status: ${currentBuild.currentResult}
Build: ${env.BUILD_URL}
JUnit report: ${env.BUILD_URL}testReport/
Allure report: ${env.BUILD_URL}allure/
Archived reports: ${env.BUILD_URL}artifact/""",
                   // recipientProviders: [developers(), requestor()]
                )
            }
        }
    }
}
