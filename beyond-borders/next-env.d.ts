/// <reference types="next" />
/// <reference types="next/image-types/global" />
/// <reference types="react" />

declare module 'react' {
  export = React;
  export as namespace React;
}

declare namespace React {
  export import useState = React.useState;
}

// NOTE: This file should not be edited
// see https://nextjs.org/docs/basic-features/typescript for more information.