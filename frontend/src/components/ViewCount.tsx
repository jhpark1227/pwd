type Props = {
  count: number
  className?: string
}

/** "조회 128" 형태의 조회 수 표시. */
const ViewCount = ({ count, className }: Props) => (
  <span className={className}>조회 {count.toLocaleString()}</span>
)

export default ViewCount
