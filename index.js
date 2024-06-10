import { Version } from './components/index.js'
import setting from "./model/setting.js";
import fs from 'node:fs'
import chalk from 'chalk'

let ret = []

logger.info(chalk.blue(`---------=.=---------`))
logger.info(chalk.blue(`GT插件${Version.version}载入成功^_^`))
logger.info(chalk.blue(`作者-wuliya & sky-summer`))
logger.info(chalk.blue(`---------------------`));

if (!fs.existsSync('./plugins/GT-Manual-Plugin/config'))
  fs.mkdirSync('./plugins/GT-Manual-Plugin/config')

// 初始化配置
setting.initCfg()

const files = fs
  .readdirSync('./plugins/GT-Manual-Plugin/apps')
  .filter((file) => file.endsWith('.js'))

files.forEach((file) => {
  ret.push(import(`./apps/${file}`))
})

ret = await Promise.allSettled(ret)

let apps = {}
for (let i in files) {
  let name = files[i].replace('.js', '')

  if (ret[i].status != 'fulfilled') {
    logger.error(`载入插件错误：${logger.red(name)}`)
    logger.error(ret[i].reason)
    continue
  }
  apps[name] = ret[i].value[Object.keys(ret[i].value)[0]]
}
export { apps }
