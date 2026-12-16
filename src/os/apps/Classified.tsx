import Icon from '../icons'
import { launch } from '../apps'
import { StatusBar } from '../ui'
import { DISCORD_URL } from '../../data/site'

export default function Classified() {
  return (
    <>
      <div className="os-scroll os-pad flex flex-wrap content-start gap-6">
        <button className="os-icon dark" onDoubleClick={() => launch('notepad', 'classified')} onClick={(e) => e.detail === 1 && window.innerWidth < 760 && launch('notepad', 'classified')}>
          <Icon name="notepad" size={32} />
          <span>classified.txt</span>
        </button>
        <a className="os-icon dark" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
          <Icon name="globe" size={32} />
          <span>the_real_levels.url</span>
        </a>
        <button className="os-icon dark" onDoubleClick={() => launch('secrets')} onClick={() => window.innerWidth < 760 && launch('secrets')}>
          <Icon name="lock" size={32} />
          <span>Secrets.exe</span>
        </button>
      </div>
      <StatusBar cells={['3 objects', 'you were not supposed to find this']} />
    </>
  )
}
