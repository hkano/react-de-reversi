# React (with Redux) de Reversi

<p align="center">
  <a href="https://hkano.github.io/react-de-reversi">
    <img alt="react-de-reversi" src="https://hkano.github.io/react-de-reversi/reversi.png" width="300" height="260"><br>
    https://hkano.github.io/react-de-reversi
  </a>
</p>

## Install packages

```
$ npm install
```

## Development

### run

```
$ npm run dev
```

### test

```
$ npm test
```

## Deploy

The GitHub Actions workflow tests and builds the app, then deploys it to
GitHub Pages whenever changes are pushed to `main`. It can also be started
manually from the Actions tab.

Before using the workflow, set **Settings > Pages > Build and deployment >
Source** to **GitHub Actions**. The previous `gh-pages` branch source does not
deploy the workflow's artifact.

For a manual deployment to the `gh-pages` branch instead, change the Pages
source back to that branch and run:

```
$ npm run deploy
```

## License

This project is licensed under the [MIT License](LICENSE).

## Thank

This project was bootstrapped with [Create React App](https://github.com/facebookincubator/create-react-app) and migrated to [Vite](https://vite.dev/).
