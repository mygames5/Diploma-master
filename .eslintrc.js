module.exports = {
  env: {
    browser: true,
    jest: true,
  },
  extends: [
    'plugin:react/recommended',
    'airbnb',
  ],
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 11,
    sourceType: 'module',
  },
  plugins: [
    'react',
    'react-hooks',
  ],
  rules: {
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    // Project convention: components live in .js files (Create React App default),
    // not .jsx. The ТЗ scopes the Airbnb recommendation to JS style specifically
    // ("именно JS, а не React"), so this React-specific file-extension opinion
    // is intentionally not enforced here.
    'react/jsx-filename-extension': 'off',
    // Named exports are used consistently across every component/action/reducer
    // file in this project; switching to default exports project-wide would only
    // add churn without a real benefit.
    'import/prefer-default-export': 'off',
    // PropTypes.array/object are used for a handful of props whose exact shape
    // isn't load-bearing for correctness here; requiring a full shape() for each
    // would add verbosity without meaningfully improving safety in this project.
    'react/forbid-prop-types': 'off',
    'react/require-default-props': 'off',
    // Products/TopSales intentionally spread a plain data object into <Product/>;
    // the prop set is stable and comes straight from the API response shape.
    'react/jsx-props-no-spreading': 'off',
  },
};
