import styled from 'styled-components'
import type { CategoryItem } from 'src/hooks/useCategoriesQuery'
import { respondMobile } from 'src/styles'

type Props = {
  categories: CategoryItem[]
  selectedId: string
  onSelect: (id: string) => void
}

/** 태블릿·모바일의 가로 카테고리 탭. */
const CategoryTabs = ({ categories, selectedId, onSelect }: Props) => {
  return (
    <StyledTabs>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className="tab"
          aria-pressed={category.id === selectedId}
          onClick={() => onSelect(category.id)}
        >
          {category.name}
        </button>
      ))}
    </StyledTabs>
  )
}

export default CategoryTabs

const StyledTabs = styled.div`
  display: flex;
  gap: 24px;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  .tab {
    position: relative;
    flex: none;
    padding: 0 0 11px;
    border: none;
    background: none;
    font: inherit;
    font-size: 17px;
    font-weight: 500;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.sub};
    cursor: pointer;

    &::after {
      content: '';
      position: absolute;
      left: 10%;
      bottom: 0;
      width: 80%;
      height: 3px;
      border-radius: 2px;
      background-color: ${({ theme }) => theme.colors.blue};
      transform: scaleX(0);
      transition: transform 0.15s ease;
    }

    &:hover {
      color: ${({ theme }) => theme.colors.ink};
    }

    &[aria-pressed='true'] {
      font-weight: 800;
      color: ${({ theme }) => theme.colors.ink};

      &::after {
        transform: scaleX(1);
      }
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
      border-radius: 4px;
    }
  }

  ${respondMobile} {
    gap: 20px;

    .tab {
      font-size: 16px;
    }
  }
`
