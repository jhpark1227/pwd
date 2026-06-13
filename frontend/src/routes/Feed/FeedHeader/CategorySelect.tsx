import useDropdown from 'src/hooks/useDropdown'
import { useSearchParams } from 'react-router-dom'
import React from 'react'
import { MdExpandMore } from 'react-icons/md'
import { DEFAULT_CATEGORY } from 'src/constants'
import styled from 'styled-components'
import { useCategoriesQuery } from 'src/hooks/useCategoriesQuery'

const CategorySelect: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { data, isLoading } = useCategoriesQuery()
  const [dropdownRef, opened, handleOpen] = useDropdown()

  const currentCategoryId = searchParams.get('category') ?? ''
  const currentName =
    data.find((c) => c.id === currentCategoryId)?.name ?? DEFAULT_CATEGORY

  const handleOptionClick = (id: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (id === '') {
        next.delete('category')
      } else {
        next.set('category', id)
      }
      next.delete('page')
      return next
    })
  }

  return (
    <StyledWrapper>
      <div ref={dropdownRef} className="wrapper" onClick={handleOpen}>
        {currentName} Posts <MdExpandMore />
      </div>
      {opened && !isLoading && (
        <div className="content">
          {data.map((item) => (
            <div
              className="item"
              key={item.id}
              onClick={() => handleOptionClick(item.id)}
            >
              {`${item.name} (${item.postCount})`}
            </div>
          ))}
        </div>
      )}
    </StyledWrapper>
  )
}

export default CategorySelect

const StyledWrapper = styled.div`
  position: relative;

  > .wrapper {
    display: flex;
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
    gap: 0.25rem;
    align-items: center;
    font-size: 1.25rem;
    line-height: 1.75rem;
    font-weight: 700;
    cursor: pointer;
  }

  > .content {
    position: absolute;
    z-index: 40;
    padding: 0.25rem;
    border-radius: 0.75rem;
    background-color: ${({ theme }) => theme.colors.gray2};
    color: ${({ theme }) => theme.colors.gray10};
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
      0 2px 4px -1px rgba(0, 0, 0, 0.06);

    > .item {
      padding: 0.25rem 0.5rem;
      border-radius: 0.75rem;
      font-size: 0.875rem;
      line-height: 1.25rem;
      white-space: nowrap;
      cursor: pointer;

      &:hover {
        background-color: ${({ theme }) => theme.colors.gray4};
      }
    }
  }
`
