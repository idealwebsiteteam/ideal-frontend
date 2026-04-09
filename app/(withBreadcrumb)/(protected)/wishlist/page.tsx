import { seoMetaData } from '@/utils/seoMetaData'
import WishlistCard from './WishlistCard'
import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata'
import { Metadata, ResolvingMetadata } from 'next'

// export const metadata = seoMetaData.wishlist

export async function generateMetadata(
  props: MetadataProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  return generateDynamicMetadata(MetaType.Page, 'wishlist', props, parent)
}

const Wishlist = () => {

  return (
    <>
      <div className="wishlist_main p-4">
        <div className="container">
          <h2 className='main-heading mid mb-14'>Wishlist</h2>
          <WishlistCard />
        </div>
      </div>
    </>
  )
}

export default Wishlist