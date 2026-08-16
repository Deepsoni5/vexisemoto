import { type SchemaTypeDefinition } from 'sanity'

import { blogType } from './blogType'
import { categoryType } from './categoryType'
import { customerType } from './customerType'
import { orderType } from './orderType'
import { productType } from './productType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [blogType, categoryType, customerType, productType, orderType],
}
