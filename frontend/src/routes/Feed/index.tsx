import styled from 'styled-components'
import Container from 'src/components/Container'
import { useCategoriesQuery } from 'src/hooks/useCategoriesQuery'
import { useTagsQuery } from 'src/hooks/useTagsQuery'
import { respondMobile, respondTablet } from 'src/styles'
import CategoryFilter from './CategoryFilter'
import CategoryTabs from './CategoryTabs'
import PostList from './PostList'
import TagFilter from './TagFilter'
import useFeedParams from './useFeedParams'

const Feed = () => {
  const { data: categories } = useCategoriesQuery()
  const { data: tags } = useTagsQuery()
  const { categoryId, tagId, selectCategory, toggleTag, resetFilters } = useFeedParams()

  return (
    <StyledFeed>
      <Container>
        <header className="hero">
          <h1 className="title">Blog</h1>
          <p className="subtitle">개발하며 배운 것들과 문제 해결 과정을 기록합니다.</p>
        </header>

        {/* 태블릿·모바일: 카테고리 탭 + 태그 칩 한 줄 */}
        <div className="compactFilters">
          <CategoryTabs
            categories={categories}
            selectedId={categoryId}
            onSelect={selectCategory}
          />
          <TagFilter tags={tags} selectedId={tagId} onToggle={toggleTag} layout="scroll" />
        </div>

        <div className="body">
          {/* 데스크톱: 왼쪽 필터 */}
          <aside className="sidebar" aria-label="글 필터">
            <CategoryFilter
              categories={categories}
              selectedId={categoryId}
              onSelect={selectCategory}
              onReset={resetFilters}
            />
            <hr className="divider" />
            <section className="tagSection">
              <h2 className="label">태그</h2>
              <TagFilter tags={tags} selectedId={tagId} onToggle={toggleTag} layout="wrap" />
            </section>
          </aside>

          <div className="list">
            <PostList />
          </div>
        </div>
      </Container>
    </StyledFeed>
  )
}

export default Feed

const StyledFeed = styled.div`
  .hero {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 48px 0 40px;

    .title {
      margin: 0;
      font-size: 36px;
      font-weight: 700;
      line-height: 1.2;
      color: ${({ theme }) => theme.colors.ink};
    }

    .subtitle {
      margin: 0;
      font-size: 18px;
      line-height: 1.2;
      color: ${({ theme }) => theme.colors.body};
    }
  }

  .compactFilters {
    display: none;
  }

  .body {
    display: flex;
    align-items: flex-start;
    gap: 56px;
    padding-bottom: 135px;
  }

  .sidebar {
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 32px;
    width: 240px;
  }

  .divider {
    width: 100%;
    height: 1px;
    margin: 0;
    border: none;
    background-color: ${({ theme }) => theme.colors.line};
  }

  .tagSection {
    display: flex;
    flex-direction: column;
    gap: 12px;

    .label {
      margin: 0;
      font-size: 15px;
      font-weight: 700;
      line-height: 1.2;
      color: ${({ theme }) => theme.colors.ink};
    }
  }

  .list {
    flex: 1;
    min-width: 0;
  }

  ${respondTablet} {
    .hero {
      gap: 10px;
      padding: 40px 0 28px;

      .title {
        font-size: 36px;
      }

      .subtitle {
        font-size: 17px;
      }
    }

    .compactFilters {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding-bottom: 12px;
    }

    .sidebar {
      display: none;
    }

    .body {
      display: block;
      padding-top: 8px;
      padding-bottom: 100px;
    }
  }

  ${respondMobile} {
    .hero {
      gap: 8px;
      padding: 24px 0 20px;

      .title {
        font-size: 32px;
      }

      .subtitle {
        font-size: 14px;
        line-height: 1.5;
      }
    }

    .compactFilters {
      gap: 12px;
      padding-bottom: 16px;
    }

    .body {
      padding-top: 0;
      padding-bottom: 32px;
    }
  }
`
