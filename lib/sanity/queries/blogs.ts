import { defineQuery } from "next-sanity";

/** Shared projection for blog cards (no body — keeps payload small) */
const BLOG_CARD_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "coverImage": coverImage{
    asset->{
      _id,
      url
    },
    hotspot,
    alt
  }
}`;

/**
 * Get all blogs ordered by newest first
 * Used on the /blog listing page
 */
export const ALL_BLOGS_QUERY = defineQuery(
  `*[_type == "blog"] | order(publishedAt desc) ${BLOG_CARD_PROJECTION}`
);

/**
 * Get the 3 latest blogs for the home page preview
 */
export const LATEST_BLOGS_QUERY = defineQuery(
  `*[_type == "blog"] | order(publishedAt desc) [0...3] ${BLOG_CARD_PROJECTION}`
);

/**
 * Get a single blog by slug — includes full body for the detail page
 */
export const BLOG_BY_SLUG_QUERY = defineQuery(`*[
  _type == "blog"
  && slug.current == $slug
][0] {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "coverImage": coverImage{
    asset->{
      _id,
      url
    },
    hotspot,
    alt
  },
  body[]{
    ...,
    _type == "image" => {
      ...,
      asset->{
        _id,
        url
      }
    }
  }
}`);
