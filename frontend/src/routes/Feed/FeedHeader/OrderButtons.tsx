import styled from 'styled-components'
import { useSearchParams } from 'react-router-dom'
import React from 'react'

type TOrder = 'asc' | 'desc'

const OrderButtons: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const currentOrder = (searchParams.get('order') || 'desc') as TOrder

  const handleClickOrderBy = (value: TOrder) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('order', value)
      next.delete('page')
      return next
    })
  }

  return (
    <StyledWrapper>
      <a
        data-active={currentOrder === 'desc'}
        onClick={() => handleClickOrderBy('desc')}
      >
        Desc
      </a>
      <a
        data-active={currentOrder === 'asc'}
        onClick={() => handleClickOrderBy('asc')}
      >
        Asc
      </a>
    </StyledWrapper>
  )
}

export default OrderButtons

const StyledWrapper = styled.div`
  display: flex;
  gap: 0.5rem;
  font-size: 0.875rem;
  line-height: 1.25rem;

  a {
    cursor: pointer;
    color: ${({ theme }) => theme.colors.gray10};

    &[data-active='true'] {
      font-weight: 700;
      color: ${({ theme }) => theme.colors.gray12};
    }
  }
`
