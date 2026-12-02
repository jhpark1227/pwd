// react-notion-x core styles — must be imported before any other CSS
import 'react-notion-x/src/styles.css'
import 'prismjs/themes/prism.css'
import 'katex/dist/katex.min.css'

import type { ExtendedRecordMap } from 'notion-types'
import { NotionRenderer as _NotionRenderer } from 'react-notion-x'
import { Code } from 'react-notion-x/build/third-party/code'
import { Collection } from 'react-notion-x/build/third-party/collection'
import { Equation } from 'react-notion-x/build/third-party/equation'
import Modal from 'react-modal'
import type { FC } from 'react'
import styled from 'styled-components'
import { respondMobile } from 'src/styles'

// react-notion-x's third-party Modal calls Modal.setAppElement('.notion-frame')
// at import time, but that element doesn't exist yet and throws. Bind react-modal
// to the app root instead, which always exists.
if (typeof window !== 'undefined') {
  Modal.setAppElement('#root')
}

const mapPageUrl = (id: string) => {
  return 'https://www.notion.so/' + id.replace(/-/g, '')
}

type Props = {
  recordMap: ExtendedRecordMap
  rootPageId: string
}

const NotionRenderer: FC<Props> = ({ recordMap, rootPageId }) => {
  return (
    <StyledWrapper>
      <_NotionRenderer
        recordMap={recordMap}
        rootPageId={rootPageId}
        components={{
          Code,
          Collection,
          Equation,
          Modal,
        }}
        mapPageUrl={mapPageUrl}
      />
    </StyledWrapper>
  )
}

export default NotionRenderer

const StyledWrapper = styled.div`
  /* :root의 720px 고정폭을 덮어써 본문이 부모 컬럼 폭을 따라가게 한다 */
  --notion-max-width: 100%;
  --notion-font: ${({ theme }) => theme.fontFamily};
  --fg-color: ${({ theme }) => theme.colors.ink};

  .notion {
    color: ${({ theme }) => theme.colors.ink};
  }
  .notion-collection-page-properties {
    display: none !important;
  }
  .notion-page {
    width: 100%;
    padding: 0;
  }
  .notion-text,
  .notion-list li {
    font-size: 17px;
    line-height: 1.8;
  }
  .notion-h1,
  .notion-h2 {
    font-size: 26px;
    font-weight: 700;
    line-height: 1.4;
  }
  .notion-h3 {
    font-size: 21px;
    font-weight: 700;
    line-height: 1.4;
  }
  .notion-list {
    width: 100%;
  }
  .notion-quote {
    font-size: inherit;
  }
  .notion-code {
    padding: 16px 20px;
    border-radius: 12px;
    background-color: ${({ theme }) => theme.colors.chip};
    font-size: 14px;
    line-height: 1.6;
  }
  .notion-inline-code {
    border-radius: 6px;
    background-color: ${({ theme }) => theme.colors.chip};
    color: ${({ theme }) => theme.colors.ink};
  }
  .notion-hr {
    display: block;
    height: 1px;
    background-color: ${({ theme }) => theme.colors.line};
    border: none;
    margin: 6px 0;
  }

  ${respondMobile} {
    .notion-text,
    .notion-list li {
      font-size: 16px;
    }
    .notion-h1,
    .notion-h2 {
      font-size: 22px;
    }
    .notion-h3 {
      font-size: 19px;
    }
  }
`
