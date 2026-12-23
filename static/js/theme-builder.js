// Theme builder on /theme-api/. Fills in missing colors the way Boxxy does
// (`crates/themes/src/app_theme/schema.rs` and `oklch.rs`).
(() => {
    const builder = document.getElementById('theme-builder');
    if (!builder) return;

    const PRESETS = {
        'boxxy-dark': {
            window_bg: '#1d1d20', window_fg: '#f2f4f2', accent: '#7ec868', secondary: '#7dc4e4',
            highlight: '#f5b971', sidebar_bg: '#2e2e32', card_bg: '#26262a'
        },
        'boxxy-light': {
            window_bg: '#ecfafb', window_fg: '#111418', accent: '#00acc1', secondary: '#a594f9',
            highlight: '#ff9f43', sidebar_bg: '#ffffff', card_bg: '#ffffff'
        },
        'cotton-candy': {
            window_bg: '#fff5f8', window_fg: '#1e1b24', accent: '#ff7eb6', secondary: '#7cc6fe',
            highlight: '#ffe066', sidebar_bg: '#fce8ef', card_bg: '#ffffff'
        },
        'bauhaus': {
            window_bg: '#f7f3e8', window_fg: '#141413', accent: '#e63946', secondary: '#1d4ed8',
            highlight: '#f4b400', sidebar_bg: '#ede6d3', card_bg: '#fffdf7'
        }
    };
    const OPTIONAL = ['sidebar_bg', 'card_bg'];
    const RESERVED = ['boxxy-dark', 'boxxy-light'];
    const HEX = /^#[0-9a-f]{6}$/i;

    const nameInput = document.getElementById('theme-name');
    const preview = document.getElementById('theme-preview');
    const presetButtons = builder.querySelectorAll('[data-preset]');
    const id = window.crypto?.randomUUID?.();
    let colors = {};

    const isDark = (hex) => {
        const [r, g, b] = [1, 3, 5].map((start) => {
            const c = parseInt(hex.slice(start, start + 2), 16) / 255;
            return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.22;
    };
    const textOn = (hex) => (isDark(hex) ? '#ffffff' : '#111418');

    const slugOf = (name) => {
        const slug = name.normalize('NFKD').toLowerCase()
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .slice(0, 48)
            .replace(/^-+|-+$/g, '');
        if (!slug) return 'my-theme';
        return RESERVED.includes(slug) ? `my-${slug}` : slug;
    };

    const render = () => {
        const name = nameInput.value.replace(/[\u0000-\u001f\u007f]/g, '').trim() || 'My Theme';
        const slug = slugOf(name);
        const dark = isDark(colors.window_bg);

        const vars = {
            ...colors,
            accent_fg: textOn(colors.accent),
            secondary_fg: textOn(colors.secondary),
            highlight_fg: textOn(colors.highlight),
            ink: dark ? '#07080c' : '#111418'
        };
        Object.entries(vars).forEach(([key, value]) => {
            preview.style.setProperty(`--t-${key.replace('_', '-')}`, value);
        });

        const lines = Object.entries(colors)
            .filter(([key, value]) => !OPTIONAL.includes(key) || value !== colors.window_bg)
            .map(([key, value]) => `${key.padEnd(10)} = "${value}"`);
        document.getElementById('theme-file').textContent = [
            ...(id ? [`id = "${id}"`] : []),
            `name = ${JSON.stringify(name)}`,
            `mode = "${dark ? 'dark' : 'light'}"`,
            '',
            '[colors]',
            ...lines
        ].join('\n');
        document.getElementById('manifest-file').textContent = [
            'schema_version = 2',
            '',
            '[package]',
            'version = "1.0.0"',
            'authors = ["your-name"]',
            `description = ${JSON.stringify(`${name}, a ${dark ? 'dark' : 'light'} theme.`)}`,
            'license = "MIT"',
            `tags = ["${dark ? 'dark' : 'light'}"]`
        ].join('\n');
        document.getElementById('theme-file-path').textContent = `${slug}/THEME.toml`;
        document.getElementById('manifest-file-path').textContent = `${slug}/manifest.toml`;
    };

    const colorInput = (key) => builder.querySelector(`[data-color="${key}"]`);
    const hexInput = (key) => builder.querySelector(`[data-hex="${key}"]`);

    const setColor = (key, value) => {
        colors[key] = value.toLowerCase();
        colorInput(key).value = colors[key];
        hexInput(key).value = colors[key];
        hexInput(key).removeAttribute('aria-invalid');
    };

    const markPreset = (active) => {
        presetButtons.forEach((btn) => {
            btn.classList.toggle('is-active', btn === active);
            btn.setAttribute('aria-pressed', String(btn === active));
        });
    };

    const usePreset = (btn) => {
        Object.entries(PRESETS[btn.dataset.preset]).forEach(([key, value]) => setColor(key, value));
        markPreset(btn);
        render();
    };

    presetButtons.forEach((btn) => btn.addEventListener('click', () => usePreset(btn)));
    nameInput.addEventListener('input', render);
    builder.querySelectorAll('[data-color]').forEach((input) => {
        input.addEventListener('input', () => {
            setColor(input.dataset.color, input.value);
            markPreset(null);
            render();
        });
    });
    builder.querySelectorAll('[data-hex]').forEach((input) => {
        const key = input.dataset.hex;
        input.addEventListener('input', () => {
            const value = input.value.trim();
            if (!HEX.test(value)) {
                input.setAttribute('aria-invalid', 'true');
                return;
            }
            setColor(key, value);
            markPreset(null);
            render();
        });
        input.addEventListener('blur', () => setColor(key, colors[key]));
    });

    usePreset(presetButtons[0]);
})();
