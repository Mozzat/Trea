import { useMemo, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import './App.scss'

const hotKeywords = [
  '百度热搜',
  '文心一言',
  'AI 助手',
  '天气预报',
  '今日新闻',
  '电影票房',
  '高德地图',
  '周末去哪玩',
]

const quickLinks = [
  { label: '新闻', url: 'https://news.baidu.com' },
  { label: '贴吧', url: 'https://tieba.baidu.com' },
  { label: '知道', url: 'https://zhidao.baidu.com' },
  { label: '地图', url: 'https://map.baidu.com' },
  { label: '文库', url: 'https://wenku.baidu.com' },
  { label: '视频', url: 'https://haokan.baidu.com' },
]

function App() {
  const [keyword, setKeyword] = useState('')
  const [isInputActive, setIsInputActive] = useState(false)

  const suggestions = useMemo(() => {
    const trimmed = keyword.trim().toLowerCase()
    if (!trimmed) {
      return hotKeywords.slice(0, 5)
    }

    return hotKeywords
      .filter((item) => item.toLowerCase().includes(trimmed))
      .slice(0, 6)
  }, [keyword])

  const searchInBaidu = (value: string) => {
    const query = value.trim()
    if (!query) {
      return
    }
    const url = `https://www.baidu.com/s?wd=${encodeURIComponent(query)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    searchInBaidu(keyword)
  }

  const handleLucky = () => {
    const query = keyword.trim() || suggestions[0] || hotKeywords[0]
    searchInBaidu(query)
  }

  const handleKeywordKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    value: string,
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setKeyword(value)
      searchInBaidu(value)
    }
  }

  return (
    <main className="baidu-page">
      <header className="top-nav">
        <nav>
          <a href="https://news.baidu.com" target="_blank" rel="noreferrer">
            新闻
          </a>
          <a href="https://www.hao123.com" target="_blank" rel="noreferrer">
            hao123
          </a>
          <a href="https://map.baidu.com" target="_blank" rel="noreferrer">
            地图
          </a>
        </nav>
      </header>

      <section className="search-panel">
        <h1 className="logo" aria-label="百度">
          <span className="b">百</span>
          <span className="d">度</span>
        </h1>

        <form className="search-form" onSubmit={handleSubmit}>
          <div className={`search-input-wrap ${isInputActive ? 'active' : ''}`}>
            <input
              type="text"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              onFocus={() => setIsInputActive(true)}
              onBlur={() => setIsInputActive(false)}
              placeholder="输入关键词，立即百度一下"
              aria-label="百度搜索"
            />
          </div>
          <button className="search-btn" type="submit">
            百度一下
          </button>
          <button className="lucky-btn" type="button" onClick={handleLucky}>
            手气不错
          </button>
        </form>

        <div className="suggestion-area">
          <p>热搜推荐</p>
          <ul>
            {suggestions.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setKeyword(item)
                    searchInBaidu(item)
                  }}
                  onKeyDown={(event) => handleKeywordKeyDown(event, item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="quick-links">
          {quickLinks.map((item) => (
            <a key={item.label} href={item.url} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
