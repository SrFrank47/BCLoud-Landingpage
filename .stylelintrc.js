module.exports = {
    extends: ["stylelint-config-standard"],
    plugins: ["stylelint-config-tailwindcss"],
    rules: {
        "at-rule-no-unknown": [
            true,
            {
                ignoreAtRules: [
                    "tailwind",
                    "apply",
                    "variants",
                    "responsive",
                    "screen",
                    "layer",
                    "theme",
                    "custom-variant"
                ]
            }
        ],
        "declaration-block-trailing-semicolon": null,
        "no-descending-specificity": null,
        "function-no-unknown": [
            true,
            {
                ignoreFunctions: ["theme", "oklch"]
            }
        ]
    }
};