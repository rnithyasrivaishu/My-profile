export function downloadResume(data) {
  const { personal, experience, education, certifications } = data
  const resumeHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${personal.name} - Resume</title>
  <style>
    body { font-family: Georgia, serif; color: #1C1917; max-width: 780px; margin: 36px auto; padding: 0 24px; line-height: 1.55; }
    h1 { text-align: center; margin: 0 0 4px; font-size: 28px; }
    .role { text-align: center; font-style: italic; color: #6B625A; margin: 0 0 10px; font-size: 16px; }
    .contact { text-align: center; font-family: sans-serif; font-size: 13px; color: #6B625A; margin-bottom: 22px; }
    h2 { font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; border-bottom: 1.5px solid #1C1917; padding-bottom: 4px; margin: 20px 0 10px; }
    .row { display: flex; justify-content: space-between; font-weight: 700; }
    .sub { font-style: italic; color: #6B625A; margin-bottom: 6px; }
    ul { margin: 6px 0 12px 18px; padding: 0; }
    li { margin-bottom: 4px; font-size: 14px; }
    p { margin: 0 0 8px; font-size: 14px; }
    @media print { body { margin: 12px auto; } }
  </style>
</head>
<body>
  <h1>${personal.name}</h1>
  <p class="role">Frontend Developer | React.js Developer</p>
  <p class="contact">${personal.email} &nbsp;|&nbsp; ${personal.phoneDisplay} &nbsp;|&nbsp; ${personal.location}</p>

  <h2>Summary</h2>
  <p>${personal.summary}</p>

  <h2>Professional Experience</h2>
  <div class="row"><span>${experience.role}</span><span>${experience.period}</span></div>
  <div class="sub">${experience.company}, ${experience.location}</div>
  <ul>${experience.responsibilities.map((r) => `<li>${r}</li>`).join('')}</ul>

  <h2>Project</h2>
  <div class="row"><span>Gobi360 | Local Marketplace &amp; Services Platform</span></div>
  <div class="sub">Technologies: React.js, JavaScript, HTML5, CSS3, RESTful APIs</div>
  <ul>
    <li>Developed a responsive marketplace connecting customers with local shops and service providers.</li>
    <li>Implemented shop discovery, product browsing, online ordering, and service enquiries.</li>
    <li>Integrated a purchase-based reward points system.</li>
    <li>Integrated RESTful APIs for shops, products, orders, and services.</li>
    <li>Developed reusable React components.</li>
  </ul>

  <h2>Education</h2>
  ${education
    .map(
      (e) => `
    <div class="row"><span>${e.degree} — CGPA: ${e.cgpa}</span><span>${e.period}</span></div>
    <p class="sub">${e.institution} • ${e.university}</p>`
    )
    .join('')}

  <h2>Skills</h2>
  <p><strong>Languages:</strong> JavaScript (ES6+), Python</p>
  <p><strong>Frontend:</strong> React.js, HTML5, CSS3</p>
  <p><strong>Web Services:</strong> RESTful API Integration, API Handling, Postman</p>
  <p><strong>Database:</strong> MySQL</p>
  <p><strong>Cloud &amp; Version Control:</strong> AWS, Git, GitHub</p>

  <h2>Certificates</h2>
  <ul>
    ${certifications.map((c) => `<li><strong>${c.title}</strong> — ${c.issuer}</li>`).join('')}
  </ul>
</body>
</html>`

  const blob = new Blob([resumeHtml], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Nithyasri_Ramesh_Resume.html'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
