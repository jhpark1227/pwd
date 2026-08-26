import { useState } from 'react'
import SearchInput from './SearchInput'
import { FeedHeader } from './FeedHeader'
import Footer from './Footer'
import styled from 'styled-components'
import TagList from './TagList'
import MobileProfileCard from './MobileProfileCard'
import ProfileCard from './ProfileCard'
import ServiceCard from './ServiceCard'
import ContactCard from './ContactCard'
import PostList from './PostList'
import PinnedPosts from './PostList/PinnedPosts'
import { useTagsQuery } from 'src/hooks/useTagsQuery'

const HEADER_HEIGHT = 73

const Feed: React.FC = () => {
  const [q, setQ] = useState('')
  // TagList renders twice (desktop sidebar / mobile row) with only CSS hiding
  // one of them, so the tags are fetched here once and shared by both.
  const { data: tags } = useTagsQuery()

  return (
    <StyledWrapper>
      <div className="lt">
        <div className="inner">
          <TagList tags={tags} />
        </div>
      </div>
      <div className="mid">
        <MobileProfileCard />
        <PinnedPosts q={q} />
        <div id="feed-search-anchor" />
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="tags">
          <TagList tags={tags} />
        </div>
        <FeedHeader />
        <PostList />
        <div className="footer">
          <Footer />
        </div>
      </div>
      <div className="rt">
        <div className="inner">
          <ProfileCard />
          <ServiceCard />
          <ContactCard />
          <div className="footer">
            <Footer />
          </div>
        </div>
      </div>
    </StyledWrapper>
  )
}

export default Feed

const StyledWrapper = styled.div`
  display: block;
  padding: 0.5rem 0;

  @media (min-width: 1024px) {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 1.5rem;
    height: calc(100vh - ${HEADER_HEIGHT}px);
    overflow: hidden;
    padding: 0;
  }

  > .lt {
    display: none;

    @media (min-width: 1024px) {
      display: block;
      grid-column: span 2 / span 2;
      overflow-y: auto;
      padding: 2rem 0;
      scrollbar-width: none;
      -ms-overflow-style: none;

      &::-webkit-scrollbar {
        display: none;
      }
    }
  }

  > .mid {
    grid-column: span 12 / span 12;

    @media (min-width: 1024px) {
      grid-column: span 7 / span 7;
      overflow-y: auto;
      padding: 2rem 0;
      scrollbar-width: none;
      -ms-overflow-style: none;

      &::-webkit-scrollbar {
        display: none;
      }
    }

    > .tags {
      display: block;

      @media (min-width: 1024px) {
        display: none;
      }
    }

    > .footer {
      padding-bottom: 2rem;

      @media (min-width: 1024px) {
        display: none;
      }
    }
  }

  > .rt {
    display: none;

    @media (min-width: 1024px) {
      display: block;
      grid-column: span 3 / span 3;
      overflow-y: auto;
      padding: 2rem 0;
      scrollbar-width: none;
      -ms-overflow-style: none;

      &::-webkit-scrollbar {
        display: none;
      }
    }

    > .inner {
      height: 100%;
    }

    .footer {
      padding-top: 1rem;
    }
  }
`
