# asm582.github.io

Personal site: static HTML/CSS with no build step.

- `index.html`: all content. A claim cites a source with `<a class="c" href="#r-some-id"></a>`;
  the source is an `<li id="r-some-id">` in the **Sources** list. A small script at the bottom numbers them.
- `style.css`: styles (light and dark mode).

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Check citations

```bash
python3 - <<'EOF'
import re; h=open('index.html').read()
c=set(re.findall(r'class="c" href="#(r-[\w-]+)"',h)); r=set(re.findall(r'<li id="(r-[\w-]+)"',h))
print("missing:",c-r,"unused:",r-c)
EOF
```

## Publish on GitHub Pages

```bash
git init && git add . && git commit -m "Initial site"
gh repo create asm582.github.io --public --source=. --push
# Settings → Pages → Deploy from branch: main / root
```

The site will be at https://asm582.github.io.

## Talk slides

Put each deck (PDF) in `slides/` with the file name set in that talk's `data-slides` attribute in `index.html`;
a **Slides** button then appears on the talk card automatically:

- `slides/2027-eu-inference-pod-startup.pdf`
- `slides/2026-na-llm-autoscaling-llm-d.pdf`
- `slides/2026-eu-federated-llm-d.pdf`
- `slides/2025-na-data-locality-panel.pdf`
- `slides/2024-na-incremental-gpu-slicing.pdf`
- `slides/2024-eu-dra-gpu-slicing.pdf`
- `slides/2024-eu-llm-serving-dra.pdf`
- `slides/2023-na-mcad.pdf`

## Contact form

GitHub Pages is static, so the form needs a delivery target. At the bottom of `index.html`, set either
`CONTACT_ENDPOINT` (e.g. a free https://formspree.io form URL: messages go to your inbox and your address stays hidden)
or `CONTACT_EMAIL` (opens the visitor's mail app; your address is visible in the page source).
Until one is set, the form points visitors to LinkedIn.
