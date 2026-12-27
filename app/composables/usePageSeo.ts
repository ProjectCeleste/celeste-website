/** Sets the title and the matching social tags of a page. */
export function usePageSeo(title: string) {
  const { baseUrl } = useRuntimeConfig().public
  const path = useRoute().path.replace(/(.)\/$/, "$1")

  useSeoMeta({
    title,
    ogTitle: title,
    ogUrl: baseUrl + path,
    twitterTitle: title
  })
}
