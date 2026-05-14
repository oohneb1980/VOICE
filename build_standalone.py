# Build a single self-contained index.html that works on file://
# Inlines styles.css, data.js, and app.jsx into the HTML

with open('styles.css', 'r', encoding='utf-8') as f:
    css = f.read()
with open('data.js', 'r', encoding='utf-8') as f:
    data = f.read()
with open('app.jsx', 'r', encoding='utf-8') as f:
    app = f.read()

html = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>V.O.I.C.E. — Community Translation Portal</title>
  <meta name="description" content="Volunteer Ownership, Impact, & Community Engagement. A whole-of-government community translation portal for Singapore." />

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Serif+SC:wght@400;500;700&family=Noto+Sans+Tamil:wght@400;500;700&display=swap" rel="stylesheet">

  <style>
__CSS__
  </style>

  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
</head>
<body>
  <div id="root">
    <div style="display:flex;align-items:center;justify-content:center;min-height:100vh;font-family:system-ui;color:#555;">
      Loading V.O.I.C.E. portal…
    </div>
  </div>

  <script>
__DATA__
  </script>

  <script type="text/babel" data-presets="react">
__APP__
  </script>
</body>
</html>
'''

# Replace placeholders (avoid .format/.replace conflicts with braces in code)
html = html.replace('__CSS__', css)
html = html.replace('__DATA__', data)
html = html.replace('__APP__', app)

with open('voice-portal-standalone.html', 'w', encoding='utf-8') as f:
    f.write(html)

import os
print('Wrote voice-portal-standalone.html')
print('Size:', os.path.getsize('voice-portal-standalone.html'), 'bytes')
