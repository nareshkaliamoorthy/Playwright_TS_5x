import { test, expect } from '../../fixtures/base.fixtures';
import { PlaywrightLabLoginPage } from '../../pages/playwrightLabLoginPage';
//ui //ui
test.describe("Login Functionality", () => {
    test("Valid Login", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login1", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login2", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login22", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login3", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login4", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login5", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login6", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login7", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login8", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login9", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login10", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login11", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })
    test("Valid Login12", { tag: ["@regression"] }, async ({ page, playwrightLabLoginPage, playwrightLabHomePage }) => {
        await playwrightLabLoginPage.login("test@playlab.com", "Password123");
        await playwrightLabLoginPage.gotoDashboard();
        await playwrightLabHomePage.enterFullName("Naresh K");
        await playwrightLabHomePage.enterPassword("PASSWORD!@")
        await playwrightLabHomePage.enterBioText("BIO TEXT But I'd prefer getByTestId() here because the page already provides a dedicated test ID. ");
        await playwrightLabHomePage.enterDOB("19-07-1986");
        await playwrightLabHomePage.selectCountry("Australia");
        await playwrightLabHomePage.selectGender("Female");
        await playwrightLabHomePage.selectSkills(["Java", "JavaScript", "Python", "C#"]);
        await playwrightLabHomePage.checkTerms();
        //await playwrightLabHomePage.selectPriority("Low");
        await playwrightLabHomePage.slideVolume(0.89);
        await playwrightLabHomePage.slidePrice(750);
        //await playwrightLabHomePage.uploadFiles(["./test_data/Naresh_K_AAM.pdf", "C:/Users/DELL/Naresh_K/ID PROOFS/PAN_ID.jpeg"]);
        await playwrightLabHomePage.selectProgrammingSkills("cloj", "Clojure");
        await playwrightLabHomePage.selectFrameworks(["React", "Vue.js", "Nuxt.js", "Astro"]);
        await playwrightLabHomePage.selectCity("T", "Tokyo");
        //await playwrightLabHomePage.getUserManagementTblHeader();
        //await playwrightLabHomePage.getUserManagementTblRows();
        //await playwrightLabHomePage.getFilteredUsers("active", "admin");
        await playwrightLabHomePage.getTableData("fruitTbl");
        await page.waitForTimeout(5000);

    })


})