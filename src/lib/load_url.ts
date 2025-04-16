import {PUBLIC_DEV_URL, PUBLIC_PROD_URL} from "$env/static/public"
import {dev} from "$app/environment"

export function getUrl(): string{
  if (dev){
    return PUBLIC_DEV_URL
  }
  return PUBLIC_PROD_URL
}