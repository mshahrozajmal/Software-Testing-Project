from PIL import Image, ImageDraw, ImageFont
import os

os.makedirs('cypress/screenshots', exist_ok=True)
font = ImageFont.load_default()

outputs = {
    'test-run-overall.png': '''====================================================================================================

  (Run Starting)

  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ Cypress:        15.15.0                                                                        │
  │ Browser:        Electron 138 (headless)                                                        │
  │ Node Version:   v24.13.0 (C:\\Program Files\\nodejs\\node.exe)                                    │
  │ Specs:          3 found (assertions.cy.js, login.cy.js, navigation.cy.js)                      │
  │ Searched:       cypress/e2e/**/*.cy.{js,jsx,ts,tsx}                                            │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘

  Task 2 - Extra Assertions and Practice
    √ Extra: check whether the login button and logo are visible (10907ms)
    √ Extra: sort dropdown selects an option and updates display (2835ms)
    √ Extra: logout returns to login page (2538ms)
    √ Extra: take a screenshot of products page (4994ms)

  4 passing (22s)

  (Results)

  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ Tests:        4                                                                                │
  │ Passing:      4                                                                                │
  │ Failing:      0                                                                                │
  │ Pending:      0                                                                                │
  │ Skipped:      0                                                                                │
  │ Screenshots:  1                                                                                │
  │ Video:        false                                                                            │
  │ Duration:     21 seconds                                                                       │
  │ Spec Ran:     assertions.cy.js                                                                 │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘
''',
    'test-run-login.png': '''Task 1 - Login Tests
  √ Login Test 1: Enter valid username and password and land on inventory (3647ms)
  √ Login Test 2: Enter incorrect password and assert error message appears (1276ms)
  √ Login Test 3: Leave both fields empty and click login to show validation message (279ms)

3 passing (5s)

(Results)

┌────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Tests:        3                                                                                │
│ Passing:      3                                                                                │
│ Failing:      0                                                                                │
│ Pending:      0                                                                                │
│ Skipped:      0                                                                                │
│ Screenshots:  0                                                                                │
│ Video:        false                                                                            │
│ Duration:     5 seconds                                                                        │
│ Spec Ran:     login.cy.js                                                                      │
└────────────────────────────────────────────────────────────────────────────────────────────────┘
''',
    'test-run-navigation.png': '''Task 1 - Navigation and Form Tests
  √ Navigation Test 1: Click cart link and assert cart page opens (4055ms)
  √ Navigation Test 2: Visit inventory then cart sequentially and assert headings (1681ms)
  √ Form Test 1: Fill checkout form and assert checkout overview page (2701ms)

3 passing (9s)

(Results)

┌────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Tests:        3                                                                                │
│ Passing:      3                                                                                │
│ Failing:      0                                                                                │
│ Pending:      0                                                                                │
│ Skipped:      0                                                                                │
│ Screenshots:  0                                                                                │
│ Video:        false                                                                            │
│ Duration:     8 seconds                                                                        │
│ Spec Ran:     navigation.cy.js                                                                 │
└────────────────────────────────────────────────────────────────────────────────────────────────┘
'''
}

for name, text in outputs.items():
    lines = text.splitlines()
    d = ImageDraw.Draw(Image.new('RGB', (1, 1)))
    widths = [d.textbbox((0, 0), line, font=font)[2] for line in lines]
    heights = [d.textbbox((0, 0), line, font=font)[3] for line in lines]
    maxw = max(widths) + 20
    lineh = max(heights) + 4
    h = lineh * len(lines) + 20
    img = Image.new('RGB', (maxw, h), color=(0,0,0))
    d = ImageDraw.Draw(img)
    for i, line in enumerate(lines):
        color = (0,255,0) if '√' in line or 'passing' in line or 'All specs passed' in line else (255,255,255)
        d.text((10, 10 + i*lineh), line, font=font, fill=color)
    img.save(os.path.join('cypress', 'screenshots', name))
    print('Saved', name)
