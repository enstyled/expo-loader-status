# A loader's status doesn't reach its page

With `web.output: "server"`, a loader that returns a `Response` with status 404 gives its page status 200, and the headers it sets are lost.

```sh
npm install
npm run build
npm run serve
```

In another terminal:

```sh
curl -i http://localhost:8081/posts/missing
curl -i http://localhost:8081/_expo/loaders/posts/missing
```

The first is the page: `200`, without `X-From-Loader`. The second is the same loader's data: `404`, with it. The loader is in [src/app/posts/[id].tsx](src/app/posts/%5Bid%5D.tsx).

`npm start` instead of the build shows the same.
