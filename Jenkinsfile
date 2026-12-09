pipeline {
    agent none

    options {
        skipDefaultCheckout(true)
        timeout(time: 120, unit: 'MINUTES')
        timestamps()
    }

    environment {
        CI = 'true'
    }

    parameters {
        choice(name: 'TEST_SUITE', choices: ['UI', 'API', 'ALL', 'CUSTOM'],
               description: 'Select the Playwright test suite')
        string(name: 'CUSTOM_GREP', defaultValue: '@regression',
               description: 'Playwright grep pattern used when TEST_SUITE is CUSTOM')
        choice(name: 'BROWSER', choices: ['chromium', 'firefox', 'webkit'],
               description: 'Browser project to run')
        choice(name: 'RUN_MODE', choices: ['headless', 'headed'],
               description: 'Run browser headless or headed')
        string(name: 'SHARD_COUNT', defaultValue: '2',
               description: 'Number of parallel Playwright shards. Must be a positive integer.')
    }

    stages {
        stage('Run Playwright Shards in Parallel') {
            steps {
                script {
                    int shardCount
                    try {
                        shardCount = params.SHARD_COUNT.trim().toInteger()
                    } catch (Exception ignored) {
                        error("SHARD_COUNT must be a positive integer. Received: '${params.SHARD_COUNT}'")
                    }

                    if (shardCount < 1) {
                        error("SHARD_COUNT must be at least 1. Received: ${shardCount}")
                    }

                    def grepPattern = getGrepPattern(params.TEST_SUITE, params.CUSTOM_GREP)
                    def shardBranches = [:]

                    for (int i = 1; i <= shardCount; i++) {
                        final int shardIndex = i
                        final int totalShards = shardCount
                        final String shardGrep = grepPattern

                        shardBranches["Shard ${shardIndex} of ${totalShards}"] = {
                            node('playwright-agent') {
                                deleteDir()
                                checkout scm

                                try {
                                    withEnv([
                                        "SHARD_INDEX=${shardIndex}",
                                        "SHARD_COUNT=${totalShards}",
                                        "TEST_GREP=${shardGrep}",
                                        "PLAYWRIGHT_BROWSER=${params.BROWSER}",
                                        "PLAYWRIGHT_MODE=${params.RUN_MODE}",
                                        "PLAYWRIGHT_IMAGE=playwright-ts-5x:${env.BUILD_NUMBER}-shard-${shardIndex}",
                                        "CONTAINER_NAME=pw-${env.BUILD_NUMBER}-shard-${shardIndex}"
                                    ]) {
                                        bat '''
                                            @echo on
                                            setlocal EnableDelayedExpansion

                                            if exist "blob-reports/shard-%SHARD_INDEX%" rmdir /S /Q "blob-reports/shard-%SHARD_INDEX%"
                                            if exist "playwright-report/shard-%SHARD_INDEX%" rmdir /S /Q "playwright-report/shard-%SHARD_INDEX%"
                                            if exist "test-results/shard-%SHARD_INDEX%" rmdir /S /Q "test-results/shard-%SHARD_INDEX%"
                                            if exist "junit-results/shard-%SHARD_INDEX%.xml" del /Q "junit-results/shard-%SHARD_INDEX%.xml"
                                            if exist "allure-results/shard-%SHARD_INDEX%" rmdir /S /Q "allure-results/shard-%SHARD_INDEX%"

                                            if not exist "blob-reports" mkdir "blob-reports"
                                            if not exist "playwright-report" mkdir "playwright-report"
                                            if not exist "test-results" mkdir "test-results"
                                            if not exist "junit-results" mkdir "junit-results"
                                            if not exist "allure-results" mkdir "allure-results"

                                            mkdir "blob-reports/shard-%SHARD_INDEX%"
                                            mkdir "playwright-report/shard-%SHARD_INDEX%"
                                            mkdir "test-results/shard-%SHARD_INDEX%"
                                            mkdir "allure-results/shard-%SHARD_INDEX%"

                                            docker build --file dockerfile --tag "%PLAYWRIGHT_IMAGE%" .
                                            if errorlevel 1 exit /b 1

                                            docker rm -f "%CONTAINER_NAME%" >nul 2>nul

                                            if /I "%PLAYWRIGHT_MODE%"=="headed" (
                                                docker create --name "%CONTAINER_NAME%" ^
                                                  -e CI=true -e TEST_GREP="%TEST_GREP%" ^
                                                  -e PLAYWRIGHT_BROWSER="%PLAYWRIGHT_BROWSER%" ^
                                                  -e PLAYWRIGHT_MODE="%PLAYWRIGHT_MODE%" ^
                                                  -e PLAYWRIGHT_HTML_OUTPUT_DIR=/tmp/pw-output/playwright-report/shard-%SHARD_INDEX% ^
                                                  -e PLAYWRIGHT_JUNIT_OUTPUT_FILE=/tmp/pw-output/junit-results/shard-%SHARD_INDEX%.xml ^
                                                  -e ALLURE_RESULTS_DIR=/tmp/pw-output/allure-results/shard-%SHARD_INDEX% ^
                                                  -e PLAYWRIGHT_BLOB_OUTPUT_DIR=/tmp/pw-output/blob-reports/shard-%SHARD_INDEX% ^
                                                  "%PLAYWRIGHT_IMAGE%" xvfb-run -a npx playwright test ^
                                                  --grep "%TEST_GREP%" --project="%PLAYWRIGHT_BROWSER%" ^
                                                  --shard=%SHARD_INDEX%/%SHARD_COUNT% --output=/tmp/pw-output/test-results/shard-%SHARD_INDEX% --headed
                                            ) else (
                                                docker create --name "%CONTAINER_NAME%" ^
                                                  -e CI=true -e TEST_GREP="%TEST_GREP%" ^
                                                  -e PLAYWRIGHT_BROWSER="%PLAYWRIGHT_BROWSER%" ^
                                                  -e PLAYWRIGHT_MODE="%PLAYWRIGHT_MODE%" ^
                                                  -e PLAYWRIGHT_HTML_OUTPUT_DIR=/tmp/pw-output/playwright-report/shard-%SHARD_INDEX% ^
                                                  -e PLAYWRIGHT_JUNIT_OUTPUT_FILE=/tmp/pw-output/junit-results/shard-%SHARD_INDEX%.xml ^
                                                  -e ALLURE_RESULTS_DIR=/tmp/pw-output/allure-results/shard-%SHARD_INDEX% ^
                                                  -e PLAYWRIGHT_BLOB_OUTPUT_DIR=/tmp/pw-output/blob-reports/shard-%SHARD_INDEX% ^
                                                  "%PLAYWRIGHT_IMAGE%" npx playwright test ^
                                                  --grep "%TEST_GREP%" --project="%PLAYWRIGHT_BROWSER%" ^
                                                  --shard=%SHARD_INDEX%/%SHARD_COUNT%
                                            )

                                            if errorlevel 1 exit /b 1

                                            docker start -a "%CONTAINER_NAME%"
                                            set "TEST_EXIT=!ERRORLEVEL!"

                                            docker cp "%CONTAINER_NAME%:/tmp/pw-output/." "%WORKSPACE%"
                                            set "COPY_EXIT=!ERRORLEVEL!"

                                            docker rm "%CONTAINER_NAME%" >nul

                                            if not "!COPY_EXIT!"=="0" exit /b !COPY_EXIT!
                                            exit /b !TEST_EXIT!
                                        '''
                                    }
                                } finally {
                                    stash(
                                        name: "shard-${shardIndex}-results",
                                        includes: 'blob-reports/**,playwright-report/**,test-results/**,junit-results/**,allure-results/**',
                                        allowEmpty: true
                                    )
                                }
                            }
                        }
                    }

                    // Pass one combined map to parallel(); failFast is a map entry.
                    parallel(shardBranches + [failFast: false])
                }
            }
        }

        stage('Merge and Publish Reports') {
            agent { label 'playwright-agent' }
            steps {
                script {
                    int shardCount = params.SHARD_COUNT.trim().toInteger()

                    deleteDir()
                    checkout scm

                    for (int i = 1; i <= shardCount; i++) {
                        unstash "shard-${i}-results"
                    }

                    bat 'npm ci'

                    bat '''
                        @echo on
                        if not exist "blob-reports/merged-input" mkdir "blob-reports/merged-input"

                        for /D %%D in (blob-reports/shard-*) do (
                            if exist "%%D/*.zip" copy /Y "%%D/*.zip" "blob-reports/merged-input/"
                        )
                    '''

                    // Forward slashes are Windows-compatible and avoid Groovy escape parsing.
                    withEnv(["PLAYWRIGHT_HTML_OUTPUT_DIR=${env.WORKSPACE}/playwright-report/merged"]) {
                        bat '''
                            @echo on
                            if exist "blob-reports/merged-input/*.zip" (
                                npx playwright merge-reports --reporter html --config=playwright.config.ts "blob-reports/merged-input"
                            ) else (
                                echo No Playwright blob reports found; skipping HTML report merge.
                            )
                        '''
                    }

                    def allurePaths = (1..shardCount).collect { shard ->
                        [path: "allure-results/shard-${shard}"]
                    }

                    junit(testResults: 'junit-results/**/*.xml', allowEmptyResults: true)

                    archiveArtifacts(
                        artifacts: 'playwright-report/**,test-results/**,junit-results/**,allure-results/**,blob-reports/**',
                        allowEmptyArchive: true
                    )

                    allure(includeProperties: false, results: allurePaths)
                }
            }
        }
    }

    post {
        always {
            emailext(
                to: 'knareshtr@gmail.com',
                subject: "${currentBuild.currentResult}: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                body: "Build status: ${currentBuild.currentResult}\nBuild: ${env.BUILD_URL}\nJUnit report: ${env.BUILD_URL}testReport/\nAllure report: ${env.BUILD_URL}allure/\nArchived reports: ${env.BUILD_URL}artifact/"
            )
        }
    }
}

def getGrepPattern(String suite, String customGrep) {
    switch (suite) {
        case 'UI':
            return '@regression'
        case 'API':
            return '@api|@smokeapi|@smokeai'
        case 'ALL':
            return '.*'
        case 'CUSTOM':
            if (!customGrep?.trim()) {
                error('CUSTOM_GREP cannot be empty when TEST_SUITE is CUSTOM.')
            }
            return customGrep.trim()
        default:
            error("Unsupported test suite: ${suite}")
    }
}
