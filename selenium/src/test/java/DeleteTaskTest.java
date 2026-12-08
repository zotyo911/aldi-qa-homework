import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

import static org.junit.jupiter.api.Assertions.assertTrue;

class DeleteTaskTest {

    private WebDriver driver;
    private WebDriverWait wait;

    @BeforeEach
    void setUp() {
        ChromeOptions options = new ChromeOptions();

        options.addArguments(
                "--headless=new",
                "--window-size=1920,1080"
        );

        driver = new ChromeDriver(options);
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @Test
    void shouldDeleteExistingTask() {
        driver.get("https://demo.playwright.dev/todomvc/");

        String taskName = "ALDI Selenium Test";

        // Arrange: create a task
        WebElement taskInput = wait.until(
                ExpectedConditions.elementToBeClickable(
                        By.className("new-todo")
                )
        );

        taskInput.sendKeys(taskName, Keys.ENTER);

        By taskLocator = By.xpath(
                "//li[.//label[normalize-space(.)='" + taskName + "']]"
        );

        WebElement task = wait.until(
                ExpectedConditions.visibilityOfElementLocated(taskLocator)
        );

        // Act: delete the task
        new Actions(driver).moveToElement(task).perform();

        WebElement deleteButton = wait.until(
                ExpectedConditions.elementToBeClickable(
                        task.findElement(By.className("destroy"))
                )
        );

        deleteButton.click();

        // Assert: verify that the task has been removed
        assertTrue(
                wait.until(
                        ExpectedConditions.numberOfElementsToBe(taskLocator, 0)
                ).isEmpty(),
                "The deleted task should no longer exist in the task list."
        );
    }

    @AfterEach
    void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}