import {equipmentType} from './equipmentType'
import {featuredCoffeesType} from './featuredCoffeesType'
import {homePageType} from './homePageType'
import {homeSectionTypes} from './homeSections'
import {kitType} from './kitType'
import {pointOfSaleType} from './pointOfSaleType'
import {postType} from './postType'
import {producerType} from './producerType'
import {productType} from './productType'
import {seasonalCoffeeType} from './seasonalCoffeeType'
import {shopSettingsType} from './shopSettingsType'

export const schemaTypes = [
  homePageType,
  seasonalCoffeeType,
  featuredCoffeesType,
  shopSettingsType,
  ...homeSectionTypes,
  productType,
  equipmentType,
  kitType,
  producerType,
  postType,
  pointOfSaleType,
]
