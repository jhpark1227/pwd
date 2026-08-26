// react-notion-x core styles — must be imported before any other CSS
import 'react-notion-x/src/styles.css'
import 'prismjs/themes/prism-tomorrow.css'
import 'katex/dist/katex.min.css'

import type { ExtendedRecordMap } from 'notion-types'
import { NotionRenderer as _NotionRenderer } from 'react-notion-x'
import { Code } from 'react-notion-x/build/third-party/code'
import { Collection } from 'react-notion-x/build/third-party/collection'
import { Equation } from 'react-notion-x/build/third-party/equation'
import Modal from 'react-modal'
import type { FC } from 'react'
import styled from 'styled-components'
import useScheme from 'src/hooks/useScheme'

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
  const [scheme] = useScheme()
  return (
    <StyledWrapper>
      <_NotionRenderer
        darkMode={scheme === 'dark'}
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
  --notion-max-width: 50rem;

  .notion-collection-page-properties {
    display: none !important;
  }
  .notion-page {
    padding: 0;
  }
  .notion-list {
    width: 100%;
  }
  .notion-quote {
    font-size: inherit;
  }
  .notion-hr {
    display: block;
    height: 1px;
    background-color: ${({ theme }) => theme.colors.gray7};
    border: none;
    margin: 6px 0;
  }
`
