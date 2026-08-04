import axios from "axios";
import { dongjia } from "./dj.js";

export async function imageUrlToDataUrl(
  imageUrl: string,
): Promise<string | undefined> {
  const response = await axios.get(imageUrl, {
    responseType: "arraybuffer",
    timeout: 60_000,
  });
  if (response.status === 200) {
    const contentType = response.headers["content-type"] || "image/png";
    const base64 = Buffer.from(response.data).toString("base64");
    return `data:${contentType};base64,${base64}`;
  }
}

export class ImageData {
  public contentType: any;
  public data: string;
  constructor(contentType: any, data: string) {
    this.contentType = contentType;
    this.data = data;
  }
  format() {
    return `data:${this.contentType};base64,${this.data}`;
  }
}

export async function imageDataFromUrl(
  imageUrl: string,
): Promise<ImageData | undefined> {
  const response = await axios.get(imageUrl, {
    responseType: "arraybuffer",
    timeout: 60_000,
  });
  if (response.status === 200) {
    const contentType = response.headers["content-type"] || "image/png";
    const base64 = Buffer.from(response.data).toString("base64");
    return new ImageData(contentType, base64);
  }
}

export function getImageUrl(img: string) {
  if (img.startsWith("/")) return img;
  return !img.startsWith("http") ? `https://file.idongjia.cn/${img}` : img;
}

export function loginfo(tag?: string, message?: any,postfix?:string) {
  if (!dongjia.debug) {
    return;
  }
  console.log(`--- ${tag} ---`);
  console.log(message);

  if(postfix){
    console.log(postfix);
  }
}
