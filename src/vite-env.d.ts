/// <reference types="vite/client" />

declare module "*.module.css";
declare module "*.png";
declare module "*.jpg";
declare module "*.svg";
declare module "*.module.scss";
declare module "*.webp";
declare module "*.json";
declare module "*.module.scss" {
  const classes: { readonly [key: string]: string };
  export default classes;
}
