from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait, Select
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager
import time
import os

# -------------------- SETUP --------------------

driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))
wait = WebDriverWait(driver, 10)

# 🔴 CHANGE THIS PATH TO YOUR ACTUAL PROJECT LOCATION
driver.get("file:///C:/Users/garim/OneDrive/Desktop/registeration-system/index.html")

print("Page URL:", driver.current_url)
print("Page Title:", driver.title)

# Create screenshots folder
if not os.path.exists("screenshots"):
    os.makedirs("screenshots")

# -------------------- FLOW A: NEGATIVE SCENARIO --------------------
# Last Name skipped

driver.find_element(By.ID, "firstName").send_keys("Garima")
driver.find_element(By.ID, "email").send_keys("garima@gmail.com")
driver.find_element(By.ID, "phone").send_keys("+91 9779558778")

driver.find_element(By.XPATH, "//input[@value='Female']").click()
driver.find_element(By.ID, "address").send_keys("Patiala, Punjab")

Select(driver.find_element(By.ID, "country")).select_by_visible_text("India")
time.sleep(1)
Select(driver.find_element(By.ID, "state")).select_by_visible_text("Punjab")
time.sleep(1)
Select(driver.find_element(By.ID, "city")).select_by_visible_text("Patiala")

driver.find_element(By.ID, "password").send_keys("Test@1234")
driver.find_element(By.ID, "confirmPassword").send_keys("Test@1234")
driver.find_element(By.ID, "terms").click()

# Try to submit (should fail)
driver.find_element(By.ID, "submitBtn").click()
time.sleep(1)

# Validate error on Last Name
last_name_class = driver.find_element(By.ID, "lastName").get_attribute("class")
assert "error-border" in last_name_class

driver.save_screenshot("screenshots/error-state.png")
print("Negative scenario validated: Last Name error displayed")

# -------------------- FLOW B: POSITIVE SCENARIO --------------------

driver.find_element(By.ID, "lastName").send_keys("Gupta")
driver.find_element(By.ID, "submitBtn").click()

# Handle success alert
alert = wait.until(EC.alert_is_present())
assert "Registration Successful" in alert.text
alert.accept()

driver.save_screenshot("screenshots/success-state.png")
print("Positive scenario validated: Registration successful")

# -------------------- FLOW C: FORM LOGIC VALIDATION --------------------

# Country → State update check
Select(driver.find_element(By.ID, "country")).select_by_visible_text("India")
time.sleep(1)
Select(driver.find_element(By.ID, "state")).select_by_visible_text("Maharashtra")
time.sleep(1)

state_text = driver.find_element(By.ID, "city").text
assert "Pune" in state_text or "Mumbai" in state_text
print("Dropdown dependency validated")

# Password mismatch check
driver.find_element(By.ID, "password").send_keys("abc123")
driver.find_element(By.ID, "confirmPassword").send_keys("xyz123")
time.sleep(1)

submit_enabled = driver.find_element(By.ID, "submitBtn").is_enabled()
assert submit_enabled is False
print("Password mismatch validation verified")

# -------------------- CLEANUP --------------------
time.sleep(2)
driver.quit()
print("Automation completed successfully")
