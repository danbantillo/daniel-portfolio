module.exports = {
    darkMode: "class",
    content: ["./index.html", "./js/**/*.js"],
    theme: {
        extend: {
            "colors": {
                "surface-container-low": "#0e1d36",
                "on-surface-variant": "#b4c2d6",
                "tertiary": "#ffffff",
                "on-tertiary-fixed-variant": "#534600",
                "on-primary-fixed-variant": "#005142",
                "on-secondary-fixed-variant": "#004493",
                "error": "#ffb4ab",
                "surface": "#0a1628",
                "on-tertiary-container": "#756400",
                "on-error-container": "#ffdad6",
                "primary-fixed-dim": "#38debb",
                "inverse-surface": "#dde4e0",
                "surface-container-high": "#16294a",
                "surface-container-highest": "#1e3358",
                "secondary": "#adc7ff",
                "surface-dim": "#0a1628",
                "on-tertiary-fixed": "#211b00",
                "on-tertiary": "#393000",
                "on-primary": "#00382d",
                "on-secondary-container": "#00285b",
                "surface-tint": "#38debb",
                "on-primary-container": "#06142e",
                "inverse-primary": "#006b58",
                "secondary-fixed-dim": "#adc7ff",
                "outline": "#8594a8",
                "on-background": "#e1e8f2",
                "surface-bright": "#27406b",
                "primary": "#ffffff",
                "outline-variant": "#2c4066",
                "tertiary-container": "#fbe273",
                "tertiary-fixed": "#fbe273",
                "secondary-container": "#4a8eff",
                "on-error": "#690005",
                "on-primary-fixed": "#002019",
                "surface-container": "#0f2040",
                "surface-variant": "#1e3358",
                "on-surface": "#e1e8f2",
                "inverse-on-surface": "#2b322f",
                "error-container": "#93000a",
                "primary-container": "rgb(var(--accent) / <alpha-value>)",
                "surface-container-lowest": "#060e1c",
                "primary-fixed": "#5ffbd6",
                "on-secondary": "#002e68",
                "background": "#0a1628",
                "secondary-fixed": "#d8e2ff"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            "spacing": {
                "container-max-width": "1200px",
                "base": "8px",
                "section-gap-mobile": "64px",
                "section-gap-desktop": "120px",
                "gutter": "24px"
            },
            "fontFamily": {
                "display-lg": ["Geist"],
                "label-caps": ["Geist"],
                "body-md": ["Geist"],
                "display-lg-mobile": ["Geist"],
                "headline-sm": ["Geist"],
                "headline-md": ["Geist"],
                "body-lg": ["Geist"]
            },
            "fontSize": {
                "display-lg": ["72px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "label-caps": ["14px", { "lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "500" }],
                "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
                "display-lg-mobile": ["40px", { "lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                "headline-sm": ["24px", { "lineHeight": "1.4", "fontWeight": "600" }],
                "headline-md": ["32px", { "lineHeight": "1.3", "fontWeight": "600" }],
                "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }]
            }
        }
    },
    plugins: [
        require("@tailwindcss/forms"),
        require("@tailwindcss/container-queries")
    ]
};
