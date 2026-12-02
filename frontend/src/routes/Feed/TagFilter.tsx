import styled from 'styled-components'
import type { TagItem } from 'src/hooks/useTagsQuery'

type Props = {
  tags: TagItem[]
  selectedId: string
  onToggle: (id: string) => void
  /** wrap: 줄바꿈(데스크톱), scroll: 한 줄 가로 스크롤(태블릿·모바일) */
  layout: 'wrap' | 'scroll'
}

const TagFilter = ({ tags, selectedId, onToggle, layout }: Props) => {
  return (
    <StyledChips data-layout={layout}>
      {tags.map((tag) => (
        <button
          key={tag.tagId}
          type="button"
          className="chip"
          aria-pressed={tag.tagId === selectedId}
          onClick={() => onToggle(tag.tagId)}
        >
          #{tag.name}
        </button>
      ))}
    </StyledChips>
  )
}

export default TagFilter

const StyledChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 6px;

  &[data-layout='scroll'] {
    flex-wrap: nowrap;
    align-items: center;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .chip {
    flex: none;
    padding: 4px 10px;
    border: none;
    border-radius: 8px;
    background-color: ${({ theme }) => theme.colors.chip};
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.body};
    cursor: pointer;

    &:hover {
      background-color: ${({ theme }) => theme.colors.line};
    }

    &[aria-pressed='true'] {
      padding: 8px 16px;
      border-radius: 20px;
      background-color: ${({ theme }) => theme.colors.ink};
      font-size: 14px;
      color: ${({ theme }) => theme.colors.white};

      &:hover {
        background-color: ${({ theme }) => theme.colors.strong};
      }
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
    }
  }
`
