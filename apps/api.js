import plugin from "../../../lib/plugins/plugin.js";
import fs from "fs";
import yaml from "js-yaml";


const configPath = "./plugins/GT-Manual-Plugin/config/";
const configDef = "./plugins/GT-Manual-Plugin/def/";

// 合并配置文件
let defset = yaml.load(fs.readFileSync(configDef + "api.yaml", "utf8"));
let userset = yaml.load(fs.readFileSync(configPath + "api.yaml", "utf8"));
const api_list = [...defset, ...userset]

// 正则
const ApiReg = new RegExp(`^#*[Gg][Tt]使用接口[1-${api_list.length}]$`)


export class api extends plugin {
  constructor() {
    super({
      name: "GT插件",
      event: "message",
      priority: 33700,
      rule: [
        {
          reg: ApiReg,
          fnc: "api",
        }
      ]
    })
  }

  async api(e) {
    if (!e.isMaster) return false;

    let index = Number(e.msg.replace(/^#*[Gg][Tt]使用接口/, "").trim()) - 1
    if (!api_list?.[index]) return await e.reply("接口不存在", true)
    let config = yaml.load(fs.readFileSync(configPath + "gt.yaml", "utf8"));

    config.verifyAddr = api_list[index].verifyAddr;
    config.signAddr = api_list[index].signAddr;
    fs.writeFileSync(configPath + "gt.yaml", yaml.dump(config));
    await e.reply(`已将GT接口替换为接口${index + 1}，请重启云崽后生效`, true);
  }
}