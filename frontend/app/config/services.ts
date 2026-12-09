// Nexstack Solutions page — one typed entry per service. To add a new
// service: append an entry here (pick the next `number`, an `id` used as
// both the anchor id and the footer/nav target, and a `tileSpan` that keeps
// the overview grid's 7/5 alternation), then add a matching `#preview` slot
// case in `pages/solutions/index.vue`'s service-detail loop.

export interface NexstackService {
  id: 'web' | 'software' | 'mobile' | 'design' | 'cloud' | 'api'
  number: string
  category: string
  name: string
  tileDescription: string
  detailParagraph: string
  subServices: string[]
  /** 12-column span for the services-overview tile (alternates 7/5). */
  tileSpan: 7 | 5
  /** Detail-section composition: left/right alternate text+preview sides; 'stacked' is full-width (design section only). */
  layout: 'left' | 'right' | 'stacked'
}

// Every string field below (category/name/tileDescription/detailParagraph/
// subServices) is an i18n KEY, not display text — consumers (NxServicesOverview.vue,
// pages/solutions/index.vue, NxInquiryForm.vue) must run it through t() before
// rendering. Keep these in sync with the `solutions.services_data.*` keys in
// i18n/locales/{en,km}.json.
export const services: NexstackService[] = [
  {
    id: 'web',
    number: '01',
    category: 'solutions.services_data.web.category',
    name: 'solutions.services_data.web.name',
    tileDescription: 'solutions.services_data.web.tile_description',
    detailParagraph: 'solutions.services_data.web.detail_paragraph',
    subServices: [
      'solutions.services_data.web.sub_service_1',
      'solutions.services_data.web.sub_service_2',
      'solutions.services_data.web.sub_service_3',
      'solutions.services_data.web.sub_service_4',
      'solutions.services_data.web.sub_service_5'
    ],
    tileSpan: 7,
    layout: 'left'
  },
  {
    id: 'software',
    number: '02',
    category: 'solutions.services_data.software.category',
    name: 'solutions.services_data.software.name',
    tileDescription: 'solutions.services_data.software.tile_description',
    detailParagraph: 'solutions.services_data.software.detail_paragraph',
    subServices: [
      'solutions.services_data.software.sub_service_1',
      'solutions.services_data.software.sub_service_2',
      'solutions.services_data.software.sub_service_3',
      'solutions.services_data.software.sub_service_4',
      'solutions.services_data.software.sub_service_5'
    ],
    tileSpan: 5,
    layout: 'right'
  },
  {
    id: 'mobile',
    number: '03',
    category: 'solutions.services_data.mobile.category',
    name: 'solutions.services_data.mobile.name',
    tileDescription: 'solutions.services_data.mobile.tile_description',
    detailParagraph: 'solutions.services_data.mobile.detail_paragraph',
    subServices: [
      'solutions.services_data.mobile.sub_service_1',
      'solutions.services_data.mobile.sub_service_2',
      'solutions.services_data.mobile.sub_service_3',
      'solutions.services_data.mobile.sub_service_4'
    ],
    tileSpan: 5,
    layout: 'left'
  },
  {
    id: 'design',
    number: '04',
    category: 'solutions.services_data.design.category',
    name: 'solutions.services_data.design.name',
    tileDescription: 'solutions.services_data.design.tile_description',
    detailParagraph: 'solutions.services_data.design.detail_paragraph',
    subServices: [
      'solutions.services_data.design.sub_service_1',
      'solutions.services_data.design.sub_service_2',
      'solutions.services_data.design.sub_service_3',
      'solutions.services_data.design.sub_service_4',
      'solutions.services_data.design.sub_service_5'
    ],
    tileSpan: 7,
    layout: 'stacked'
  },
  {
    id: 'cloud',
    number: '05',
    category: 'solutions.services_data.cloud.category',
    name: 'solutions.services_data.cloud.name',
    tileDescription: 'solutions.services_data.cloud.tile_description',
    detailParagraph: 'solutions.services_data.cloud.detail_paragraph',
    subServices: [
      'solutions.services_data.cloud.sub_service_1',
      'solutions.services_data.cloud.sub_service_2',
      'solutions.services_data.cloud.sub_service_3',
      'solutions.services_data.cloud.sub_service_4'
    ],
    tileSpan: 7,
    layout: 'right'
  },
  {
    id: 'api',
    number: '06',
    category: 'solutions.services_data.api.category',
    name: 'solutions.services_data.api.name',
    tileDescription: 'solutions.services_data.api.tile_description',
    detailParagraph: 'solutions.services_data.api.detail_paragraph',
    subServices: [
      'solutions.services_data.api.sub_service_1',
      'solutions.services_data.api.sub_service_2',
      'solutions.services_data.api.sub_service_3',
      'solutions.services_data.api.sub_service_4'
    ],
    tileSpan: 5,
    layout: 'left'
  }
]
