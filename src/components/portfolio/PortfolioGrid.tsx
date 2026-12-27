import { useState, useMemo, useEffect } from 'react';

interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: string;
  thumbnail?: string;
  featured: boolean;
}

interface CategoryDef {
  id: string;
  label: string;
  description: string;
}

interface Props {
  posts: Post[];
  categories: readonly CategoryDef[];
}

const POSTS_PER_PAGE = 12;

const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
];
const MONTHS_SHORT = [
  'jan', 'feb', 'mar', 'apr', 'may', 'jun',
  'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
];

function matchesDateQuery(dateStr: string, query: string): boolean {
  const date = new Date(dateStr);
  const year = date.getFullYear().toString();
  const monthIdx = date.getMonth();
  const monthFull = MONTHS[monthIdx];
  const monthShort = MONTHS_SHORT[monthIdx];
  const q = query.toLowerCase().trim();

  if (q === year) return true;
  if (q === monthFull || q === monthShort) return true;
  if (q.includes(monthFull) && q.includes(year)) return true;
  if (q.includes(monthShort) && q.includes(year)) return true;
  const slashMatch = q.match(/^(\d{1,2})\s*[\/\-]\s*(\d{4})$/);
  if (slashMatch) {
    const qMonth = parseInt(slashMatch[1]) - 1;
    const qYear = slashMatch[2];
    return monthIdx === qMonth && year === qYear;
  }
  return false;
}

const tabs = [
  ['all','All'], ['writings','Stories'], ['films','Films'], 
  ['data-science','AI'], ['cycling','Cycling']
];
const highlights = ['d143-urinate-farther-dream-further','d123-fallen-leaves','d134-baap-ka-road'];
const priority = (slug:string) => {
  const index = highlights.indexOf(slug);
  return index < 0 ? highlights.length : index;
};
type Order = 'highlights' | 'newest' | 'oldest';

export default function PortfolioGrid({ posts, categories }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<Order>('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const [searchOpen, setSearchOpen] = useState(false);
  const extra = categories.filter(c=>!tabs.some(([id])=>id===c.id));
  const moreActive = extra.some(c=>c.id===activeCategory);
  const categoryName = (id:string) => tabs.find(([key])=>key===id)?.[1] ?? categories.find(c=>c.id===id)?.label ?? 'All categories';

  // Read initial category from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category')==='ai' ? 'data-science' : params.get('category');
    if (cat && categories.some(c => c.id === cat)) {
      setActiveCategory(cat);
    }
  }, []);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery, sortBy]);

  const filteredPosts = useMemo(() => {
    let result = [...posts];

    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q)) ||
        matchesDateQuery(p.date, q)
      );
    }

    result.sort((a, b) => {
      if (sortBy === 'highlights') return priority(a.slug) - priority(b.slug);
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [posts, activeCategory, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const selectCategory = (id:string) => {
    setActiveCategory(id);
    if (window.location.protocol.startsWith('http')) {
      const url = new URL(window.location.href);
      if(id==='all') url.searchParams.delete('category');
      else url.searchParams.set('category',id);
      window.history.replaceState(null,'',url);
    }
  };
  const clearFilters = () => {
    selectCategory('all');
    setSearchQuery('');
    setSortBy('newest');
    setCurrentPage(1);
  };

  const turnPage = (offset:number) => {
    setCurrentPage(page=>page+offset);
    window.scrollTo({top:0,behavior:'instant'});
  };
  const isFiltered = activeCategory!=='all' || sortBy!=='newest';
  const closeSearch = () => {setSearchOpen(false);setSearchQuery('')};

  return (
    <div className="library-list" onKeyDown={event=>{
      if(event.key==='Escape'){
        closeSearch();
      }
    }}>
      <header className="list-head">
        <h1>Explore</h1>
        <button aria-label={searchOpen?'Close search':'Search posts'} aria-expanded={searchOpen}
          onClick={()=>searchOpen?closeSearch():setSearchOpen(true)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            {searchOpen?<path d="M5 5l14 14M5 19L19 5"/>:<><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></>}
          </svg>
        </button>
        <label className="work-choice">
          Sort {sortBy==='oldest'?'↑':'↓'}
          <select aria-label="Sort" value={sortBy} onChange={e=>setSortBy(e.target.value as Order)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="highlights">Highlights first</option>
          </select>
        </label>
      </header>
      <div className="work-tabs" role="group" aria-label="Categories">
        {tabs.map(([id,label])=><button key={id} aria-pressed={activeCategory===id}
          onClick={()=>selectCategory(id)}>{label}</button>)}
        {extra.map(c=><button className="desktop-category" key={c.id} aria-pressed={activeCategory===c.id}
          onClick={()=>selectCategory(c.id)}>{c.label}</button>)}
        <label className="work-choice" data-active={moreActive}>
          More
          <select aria-label="More categories" value={moreActive?activeCategory:''} onChange={e=>selectCategory(e.target.value)}>
            <option value="" disabled>More categories</option>
            {extra.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </label>
      </div>
      {searchOpen && <input className="list-search" type="search" autoFocus value={searchQuery}
        onChange={e=>setSearchQuery(e.target.value)} aria-label="Search posts" placeholder="Search titles, tags or dates" />}
      <div role="status" className="list-status">
        {(isFiltered||searchQuery.trim()) && <>
          <span>{[activeCategory!=='all' && categoryName(activeCategory),sortBy==='oldest' && 'Oldest first',sortBy==='highlights' && 'Highlights first',filteredPosts.length+' '+(filteredPosts.length===1?'post':'posts')].filter(Boolean).join(' · ')}</span>
          <button onClick={clearFilters}>Reset</button>
        </>}
      </div>
      <ul className="reading-list">
        {paginatedPosts.map(post=>(
          <li key={post.slug}>
            <a href={'/portfolio/'+post.slug} aria-label={post.title}>
              {post.thumbnail && <img src={post.thumbnail} loading="lazy" alt=""/>}
              <span>{activeCategory==='data-science'?'AI':categoryName(post.category)}</span>
              <h2>{post.title.replace(/^D\d+\s*[–—-]\s*(?=\S)/,'')}</h2>
            </a>
          </li>
        ))}
      </ul>
      {!filteredPosts.length && <p className="list-empty">No matching posts. Try another search or reset your filters.</p>}
      {totalPages>1 && <nav className="list-pages" aria-label="Archive pages">
        <button disabled={currentPage===1} onClick={()=>turnPage(-1)}>← Previous</button>
        <span>{currentPage} / {totalPages}</span>
        <button disabled={currentPage===totalPages} onClick={()=>turnPage(1)}>Next →</button>
      </nav>}
    </div>
  );
}
