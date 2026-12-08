pipeline {
    agent none

    options {
        skipDefaultCheckout(true)
        timeout(time: 60, unit: 'MINUTES')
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
    }

    stages {
        stage('Run Playwright Tests on Two Agents') {
            parallel {
                stage('Shard 1 of 2 - Agent 1') {
                    agent { label 'playwright-agent-1' }
                    steps {
                        deleteDir()
                        checkout scm
                        script {
                            def grepPattern = getGrepPattern(params.TEST_SUITE, params.CUSTOM_GREP)
                            withEnv([
                                "TEST_GREP=${grepPattern}",
                                "PLAYWRIGHT_BROWSER=${params.BROWSER}",
                                "PLAYWRIGHT_MODE=${params.RUN_MODE}",
                                "PLAYWRIGHT_IMAGE=playwright-ts-5x:${env.BUILD_NUMBER}-shard2-shard1",
                                "CONTAINER_NAME=pw-${env.BUILD_NUMBER}-shard-1"
                            ]) {
                                bat '''
                                    setlocal EnableDelayedExpansion
                                    if exist blob-reports\\shard-1 rmdir /S /Q blob-reports\\shard-1
                                    if exist playwright-report\\shard-1 rmdir /S /Q playwright-report\\shard-1
                                    if exist test-results\\shard-1 rmdir /S /Q test-results\\shard-1
                                    if exist junit-results\\shard-1.xml del /Q junit-results\\shard-1.xml
                                    if exist allure-results\\shard-1 rmdir /S /Q allure-results\\shard-1
                                    mkdir blob-reports\\shard-1
                                    mkdir playwright-report\\shard-1
                                    mkdir test-results\\shard-1
                                    mkdir junit-results
                                    mkdir allure-results\\shard-1

                                    docker build --file dockerfile --tag "%PLAYWRIGHT_IMAGE%" .
                                    if errorlevel 1 exit /b 1
                                    docker rm -f "%CONTAINER_NAME%" >nul 2>nul

                                    if /I "%PLAYWRIGHT_MODE%"=="headed" (
                                        docker create --name "%CONTAINER_NAME%" ^
                                          -e CI=true -e TEST_GREP="%TEST_GREP%" ^
                                          -e PLAYWRIGHT_BROWSER="%PLAYWRIGHT_BROWSER%" ^
                                          -e PLAYWRIGHT_MODE="%PLAYWRIGHT_MODE%" ^
                                          -e PLAYWRIGHT_HTML_OUTPUT_DIR=/tmp/pw-output/playwright-report/shard-1 ^
                                          -e PLAYWRIGHT_JUNIT_OUTPUT_FILE=/tmp/pw-output/junit-results/shard-1.xml ^
                                          -e ALLURE_RESULTS_DIR=/tmp/pw-output/allure-results/shard-1 ^
                                          -e PLAYWRIGHT_BLOB_OUTPUT_DIR=/tmp/pw-output/blob-reports/shard-1 ^
                                          "%PLAYWRIGHT_IMAGE%" xvfb-run -a npx playwright test ^
                                          --grep "%TEST_GREP%" --project="%PLAYWRIGHT_BROWSER%" ^
                                          --shard=1/2 --output=/tmp/pw-output/test-results/shard-1 --headed
                                    ) else (
                                        docker create --name "%CONTAINER_NAME%" ^
                                          -e CI=true -e TEST_GREP="%TEST_GREP%" ^
                                          -e PLAYWRIGHT_BROWSER="%PLAYWRIGHT_BROWSER%" ^
                                          -e PLAYWRIGHT_MODE="%PLAYWRIGHT_MODE%" ^
                                          -e PLAYWRIGHT_HTML_OUTPUT_DIR=/tmp/pw-output/playwright-report/shard-1 ^
                                          -e PLAYWRIGHT_JUNIT_OUTPUT_FILE=/tmp/pw-output/junit-results/shard-1.xml ^
                                          -e ALLURE_RESULTS_DIR=/tmp/pw-output/allure-results/shard-1 ^
                                          -e PLAYWRIGHT_BLOB_OUTPUT_DIR=/tmp/pw-output/blob-reports/shard-1 ^
                                          "%PLAYWRIGHT_IMAGE%" npx playwright test ^
                                          --grep "%TEST_GREP%" --project="%PLAYWRIGHT_BROWSER%" ^
                                          --shard=1/2 --output=/tmp/pw-output/test-results/shard-1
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
                        }
                    }
                    post {
                        always {
                            stash name: 'shard-1-results',
                                  includes: 'blob-reports/**,playwright-report/**,test-results/**,junit-results/**,allure-results/**',
                                  allowEmpty: true
                        }
                    }
                }

                stage('Shard 2 of 2 - Agent 2') {
                    agent { label 'playwright-agent-2' }
                    steps {
                        deleteDir()
                        checkout scm
                        script {
                            def grepPattern = getGrepPattern(params.TEST_SUITE, params.CUSTOM_GREP)
                            withEnv([
                                "TEST_GREP=${grepPattern}",
                                "PLAYWRIGHT_BROWSER=${params.BROWSER}",
                                "PLAYWRIGHT_MODE=${params.RUN_MODE}",
                                "PLAYWRIGHT_IMAGE=playwright-ts-5x:${env.BUILD_NUMBER}",
                                "CONTAINER_NAME=pw-${env.BUILD_NUMBER}-shard-2"
                            ]) {
                                bat '''
                                    setlocal EnableDelayedExpansion
                                    if exist blob-reports\\shard-2 rmdir /S /Q blob-reports\\shard-2
                                    if exist playwright-report\\shard-2 rmdir /S /Q playwright-report\\shard-2
                                    if exist test-results\\shard-2 rmdir /S /Q test-results\\shard-2
                                    if exist junit-results\\shard-2.xml del /Q junit-results\\shard-2.xml
                                    if exist allure-results\\shard-2 rmdir /S /Q allure-results\\shard-2
                                    mkdir blob-reports\\shard-2
                                    mkdir playwright-report\\shard-2
                                    mkdir test-results\\shard-2
                                    mkdir junit-results
                                    mkdir allure-results\\shard-2

                                    docker build --file dockerfile --tag "%PLAYWRIGHT_IMAGE%" .
                                    if errorlevel 1 exit /b 1
                                    docker rm -f "%CONTAINER_NAME%" >nul 2>nul

                                    if /I "%PLAYWRIGHT_MODE%"=="headed" (
                                        docker create --name "%CONTAINER_NAME%" ^
                                          -e CI=true -e TEST_GREP="%TEST_GREP%" ^
                                          -e PLAYWRIGHT_BROWSER="%PLAYWRIGHT_BROWSER%" ^
                                          -e PLAYWRIGHT_MODE="%PLAYWRIGHT_MODE%" ^
                                          -e PLAYWRIGHT_HTML_OUTPUT_DIR=/tmp/pw-output/playwright-report/shard-2 ^
                                          -e PLAYWRIGHT_JUNIT_OUTPUT_FILE=/tmp/pw-output/junit-results/shard-2.xml ^
                                          -e ALLURE_RESULTS_DIR=/tmp/pw-output/allure-results/shard-2 ^
                                          -e PLAYWRIGHT_BLOB_OUTPUT_DIR=/tmp/pw-output/blob-reports/shard-2 ^
                                          "%PLAYWRIGHT_IMAGE%" xvfb-run -a npx playwright test ^
                                          --grep "%TEST_GREP%" --project="%PLAYWRIGHT_BROWSER%" ^
                                          --shard=2/2 --output=/tmp/pw-output/test-results/shard-2 --headed
                                    ) else (
                                        docker create --name "%CONTAINER_NAME%" ^
                                          -e CI=true -e TEST_GREP="%TEST_GREP%" ^
                                          -e PLAYWRIGHT_BROWSER="%PLAYWRIGHT_BROWSER%" ^
                                          -e PLAYWRIGHT_MODE="%PLAYWRIGHT_MODE%" ^
                                          -e PLAYWRIGHT_HTML_OUTPUT_DIR=/tmp/pw-output/playwright-report/shard-2 ^
                                          -e PLAYWRIGHT_JUNIT_OUTPUT_FILE=/tmp/pw-output/junit-results/shard-2.xml ^
                                          -e ALLURE_RESULTS_DIR=/tmp/pw-output/allure-results/shard-2 ^
                                          -e PLAYWRIGHT_BLOB_OUTPUT_DIR=/tmp/pw-output/blob-reports/shard-2 ^
                                          "%PLAYWRIGHT_IMAGE%" npx playwright test ^
                                          --grep "%TEST_GREP%" --project="%PLAYWRIGHT_BROWSER%" ^
                                          --shard=2/2 --output=/tmp/pw-output/test-results/shard-2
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
                        }
                    }
                    post {
                        always {
                            stash name: 'shard-2-results',
                                  includes: 'blob-reports/**,playwright-report/**,test-results/**,junit-results/**,allure-results/**',
                                  allowEmpty: true
                        }
                    }
                }
            }
        }

        stage('Merge and Publish Reports') {
            agent { label 'playwright-agent-1' }
            steps {
                deleteDir()
                checkout scm
                unstash 'shard-1-results'
                unstash 'shard-2-results'

                bat 'npm ci'

                bat '''
                    if not exist blob-reports\\merged-input mkdir blob-reports\\merged-input
                    for %%S in (1 2) do (
                        if exist blob-reports\\shard-%%S\\*.zip (
                            copy /Y blob-reports\\shard-%%S\\*.zip blob-reports\\merged-input\\
                        )
                    )
                '''

                withEnv(["PLAYWRIGHT_HTML_OUTPUT_DIR=${env.WORKSPACE}\\playwright-report\\merged"]) {
                    bat '''
                        if exist blob-reports\\merged-input\\*.zip (
                            npx playwright merge-reports --reporter html --config=playwright.config.ts blob-reports/merged-input
                        ) else (
                            echo No Playwright blob reports found; skipping HTML report merge.
                        )
                    '''
                }

                junit testResults: 'junit-results/**/*.xml', allowEmptyResults: true
                archiveArtifacts(
                    artifacts: 'playwright-report/**,test-results/**,junit-results/**,allure-results/**,blob-reports/**',
                    allowEmptyArchive: true
                )
                allure(
                    includeProperties: false,
                    results: [
                        [path: 'allure-results/shard-1'],
                        [path: 'allure-results/shard-2']
                    ]
                )
            }
        }
    }

    post {
        always {
            emailext(
                to: 'knareshtr@gmail.com',
                subject: "${currentBuild.currentResult}: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                body: "Build status: ${currentBuild.currentResult}\\nBuild: ${env.BUILD_URL}\\nJUnit report: ${env.BUILD_URL}testReport/\\nAllure report: ${env.BUILD_URL}allure/\\nArchived reports: ${env.BUILD_URL}artifact/"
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
