import styled from 'styled-components'
import type { CategoryItem } from 'src/hooks/useCategoriesQuery'

type Props = {
  categories: CategoryItem[]
  selectedId: string
  onSelect: (id: string) => void
  onReset: () => void
}

/** 데스크톱 왼쪽 필터의 카테고리 목록. */
const CategoryFilter = ({ categories, selectedId, onSelect, onReset }: Props) => {
  return (
    <StyledSection>
      <div className="header">
        <h2 className="label">카테고리</h2>
        <button type="button" className="reset" onClick={onReset}>
          초기화
        </button>
      </div>
      <ul className="items">
        {categories.map((category) => (
          <li key={category.id}>
            <button
              type="button"
              className="item"
              aria-pressed={category.id === selectedId}
              onClick={() => onSelect(category.id)}
            >
              <span className="name">{category.name}</span>
              <span className="count">{category.postCount}</span>
            </button>
          </li>
        ))}
      </ul>
    </StyledSection>
  )
}

export default CategoryFilter

const StyledSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .label {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.ink};
  }

  .reset {
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    font-size: 13px;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.sub};
    cursor: pointer;

    &:hover {
      color: ${({ theme }) => theme.colors.ink};
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
      border-radius: 4px;
    }
  }

  .items {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 11px 14px;
    border: none;
    border-radius: 12px;
    background: transparent;
    font: inherit;
    text-align: left;
    cursor: pointer;

    .name {
      font-size: 15px;
      font-weight: 500;
      line-height: 1.2;
      color: ${({ theme }) => theme.colors.body};
    }

    .count {
      font-size: 13px;
      line-height: 1.2;
      color: ${({ theme }) => theme.colors.sub};
    }

    &:hover {
      background-color: ${({ theme }) => theme.colors.chip};
    }

    &[aria-pressed='true'] {
      background-color: ${({ theme }) => theme.colors.blueBg};

      .name {
        font-weight: 700;
        color: ${({ theme }) => theme.colors.blue};
      }

      .count {
        color: ${({ theme }) => theme.colors.blue};
      }

      &:hover {
        background-color: ${({ theme }) => theme.colors.blueHover};
      }
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
    }
  }
`
