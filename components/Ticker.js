const items = [
  'Brand Strategy', 'UI/UX Design', 'Web Development',
  'Motion Design', 'Digital Marketing', 'Product Design',
  'Brand Identity', 'Creative Direction', 'Innovation',
  'Brand Strategy', 'UI/UX Design', 'Web Development',
  'Motion Design', 'Digital Marketing', 'Product Design',
  'Brand Identity', 'Creative Direction', 'Innovation',
]

export default function Ticker() {
  return (
    <div className='ticker-wrap'>
      <div className='ticker-track'>
        {items.map((item, i) => (
          <div key={i} className='ticker-item'>
            <span className='ticker-dot' />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
