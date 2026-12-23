# AI/CS + Edu Papers

**English** | [中文](#中文)

A searchable, bilingual (English / Chinese) list of about 3,000 education-related papers from top AI and computer science venues, 1991–2026.

**Website:** https://wkeaner.github.io/ai-cs-edu-papers/

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25547801.svg)](https://doi.org/10.5281/zenodo.25547801)

<!-- stats-en -->
**Last updated:** December 22, 2026. Covers 3,017 papers from 31 venues, published 1991–2026; 97% are from 2015 onward.

<details><summary>Papers and years by venue</summary>

| Venue | Papers | Years |
|---|---:|---|
| AAAI | 438 | 2015–2026 |
| AACL | 10 | 2025–2026 |
| ACL | 73 | 2022–2026 |
| ACM MM | 37 | 2016–2026 |
| AIME-Con | 58 | 2025–2026 |
| BEA | 390 | 2012–2026 |
| CHI | 763 | 2015–2026 |
| COLING | 45 | 2024–2025 |
| COLT | 38 | 1991–2026 |
| CVPR | 59 | 2014–2026 |
| EACL | 10 | 2023–2026 |
| EMNLP | 70 | 2023–2026 |
| Findings of AACL | 6 | 2026 |
| Findings of ACL | 47 | 2023–2026 |
| Findings of EACL | 7 | 2023–2026 |
| Findings of EMNLP | 66 | 2023–2026 |
| Findings of NAACL | 6 | 2024–2025 |
| HRI | 267 | 2006–2026 |
| ICAPS | 12 | 2005–2022 |
| ICDM | 80 | 2015–2026 |
| ICLR | 55 | 2018–2026 |
| ICML | 60 | 2013–2026 |
| IJCAI | 99 | 2015–2026 |
| KDD | 53 | 2015–2026 |
| LREC | 2 | 2026 |
| NAACL | 13 | 2024–2025 |
| NeurIPS | 75 | 2015–2026 |
| RecSys | 45 | 2007–2026 |
| SIGIR | 53 | 2015–2026 |
| TACL | 4 | 2025–2026 |
| WWW | 76 | 2017–2026 |

</details>
<!-- /stats-en -->

## What's in it

- 3,017 papers from 31 venues, including ACL, EMNLP, NAACL, the BEA workshop, NeurIPS, ICML, ICLR, KDD, WWW, SIGIR, RecSys, CHI, HRI, AAAI, IJCAI, CVPR and COLT.
- Every paper has a link that was checked by hand. Where no correct link could be confirmed, the paper is listed without one.
- 2,913 papers have a 2–3 sentence summary and keyword tags, written from the paper's abstract (from OpenAlex or the paper's official proceedings page). Summaries are short paraphrases, not the authors' own words; always check the paper itself.
- Each paper is labelled with its paper type, and award papers are marked.

## Paper types

| Type | Meaning |
|---|---|
| Journal | Peer-reviewed journal |
| Main · long | Main conference long paper |
| Main · short | Main conference short paper |
| Findings | ACL-family Findings |
| Other track | Demo, datasets and other tracks |
| Workshop | Workshop or small venue |

## Topics

1. Student modeling & diagnosis
2. Assessment & scoring
3. Question & content generation
4. AI tutoring & dialogue
5. Student simulation
6. Misconceptions & errors
7. Learning recommendation & paths
8. Teachers & classrooms
9. Evaluating LLMs with psychometrics
10. Computing, HCI & AI literacy education
11. Language learning & literacy
12. Children's learning tech & games
13. Educational robots
14. Online, video & MOOC learning
15. Immersive, embodied & skill training
16. Accessibility & special education
17. Engagement, affect & multimodal analytics
18. Collaborative & peer learning
19. Equity, ethics & AI use
20. Machine teaching & learning theory
21. Education management & allocation
22. Student wellbeing & digital habits

Papers that fit none of these are under **Other**.

## Files

- `index.html`: the website (one static page, no build step).
- `papers.json`: the raw data, one record per paper (title, authors, venue, year, paper type, link, topic, award, English and Chinese summaries and tags). Download it to use the list in your own work.
- `emb/`: search vectors and related-paper lists, rebuilt by GitHub Actions from `papers.json` (`tools/embed.mjs`).
- `topics/` and `sitemap.xml`: plain pages listing each topic's papers, built by GitHub Actions (`tools/pages.mjs`) so search engines can read them.
- `vendor/`: the search model and the code that runs it in the browser, copied by GitHub Actions (`tools/vendor.mjs`) so the site needs no other servers.

Found a wrong link, a missing paper or a summary that doesn't match the paper? Please open an issue.

## How to cite

Thank you for visiting! I hope this list is helpful for your research. If it has been useful to you, I would be truly grateful if you could cite it:

Zhang, Y. (2026). *AI/CS + Edu Papers: A Bilingual List of Education Papers from AI and CS Venues*. Zenodo. https://doi.org/10.5281/zenodo.25547801

```bibtex
@misc{zhang2026aicsedupapers,
  author    = {Zhang, Ying},
  title     = {{AI/CS + Edu Papers}: A Bilingual List of Education Papers from {AI} and {CS} Venues},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25547801},
  url       = {https://doi.org/10.5281/zenodo.25547801}
}
```

This DOI always points to the latest version. GitHub's "Cite this repository" button gives the same details.

## License

The list, summaries and site are released under [CC BY 4.0](LICENSE): you may reuse and adapt them if you credit this project. Files in `vendor/` are third-party copies under their own licenses (Transformers.js: Apache 2.0; bge-small-en-v1.5: MIT).

---

## 中文

AI 与计算机顶会里的教育研究论文汇总，约 3,000 篇，覆盖 1991–2026 年，中英双语，可搜索。

**网站：** https://wkeaner.github.io/ai-cs-edu-papers/

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25547801.svg)](https://doi.org/10.5281/zenodo.25547801)

<!-- stats-zh -->
**最近更新：** 2026 年 12 月 22 日。收录 31 个会议和期刊 1991–2026 年的 3,017 篇论文，其中 97% 发表于 2015 年及以后。

<details><summary>各会议的论文数和年份</summary>

| 会议 | 论文数 | 年份 |
|---|---:|---|
| AAAI | 438 | 2015–2026 |
| AACL | 10 | 2025–2026 |
| ACL | 73 | 2022–2026 |
| ACM MM | 37 | 2016–2026 |
| AIME-Con | 58 | 2025–2026 |
| BEA | 390 | 2012–2026 |
| CHI | 763 | 2015–2026 |
| COLING | 45 | 2024–2025 |
| COLT | 38 | 1991–2026 |
| CVPR | 59 | 2014–2026 |
| EACL | 10 | 2023–2026 |
| EMNLP | 70 | 2023–2026 |
| Findings of AACL | 6 | 2026 |
| Findings of ACL | 47 | 2023–2026 |
| Findings of EACL | 7 | 2023–2026 |
| Findings of EMNLP | 66 | 2023–2026 |
| Findings of NAACL | 6 | 2024–2025 |
| HRI | 267 | 2006–2026 |
| ICAPS | 12 | 2005–2022 |
| ICDM | 80 | 2015–2026 |
| ICLR | 55 | 2018–2026 |
| ICML | 60 | 2013–2026 |
| IJCAI | 99 | 2015–2026 |
| KDD | 53 | 2015–2026 |
| LREC | 2 | 2026 |
| NAACL | 13 | 2024–2025 |
| NeurIPS | 75 | 2015–2026 |
| RecSys | 45 | 2007–2026 |
| SIGIR | 53 | 2015–2026 |
| TACL | 4 | 2025–2026 |
| WWW | 76 | 2017–2026 |

</details>
<!-- /stats-zh -->

### 内容

- 3,017 篇论文，来自 31 个会议和期刊，包括 ACL、EMNLP、NAACL、BEA workshop、NeurIPS、ICML、ICLR、KDD、WWW、SIGIR、RecSys、CHI、HRI、AAAI、IJCAI、CVPR 和 COLT。
- 每篇论文的链接都逐条核对过；确认不了正确链接的论文不放链接。
- 2,913 篇有 2 到 3 句简介和关键词标签，依据论文摘要（来自 OpenAlex 或论文所在会议的官方页面）写成。简介是简短转述，不是作者原文，引用前请看原文。
- 每篇标出论文类型，获奖论文单独标注。

### 论文类型

| 类型 | 含义 |
|---|---|
| 期刊 | 同行评审期刊 |
| 主会长文 | 主会议正式长文 |
| 主会短文 | 主会议短文 |
| Findings | ACL 系列 Findings |
| 其他 track | Demo、Datasets 等非主会 track |
| Workshop | 研讨会或小型会议 |

### 主题

1. 学生建模与诊断
2. 测评与评分
3. 出题与教学内容生成
4. AI 辅导与教学对话
5. 学生模拟
6. 误概念与错误分析
7. 学习推荐与学习路径
8. 教师与课堂
9. 用教育或心理测量方法评测大模型
10. 计算机、HCI 设计与 AI 素养教育
11. 语言学习与读写
12. 儿童学习技术与教育游戏
13. 教育机器人
14. 在线、视频与 MOOC 学习
15. 沉浸式、具身学习与技能训练
16. 无障碍与特殊教育
17. 学习投入、情感与多模态学习分析
18. 协作与同伴学习
19. 教育公平、伦理与 AI 使用
20. 机器教学与计算学习理论
21. 教育管理与资源分配
22. 学生心理健康与数字习惯

不属于以上主题的论文归在 **其他**。

### 文件

- `index.html`：网站页面（单个静态页面，不需要构建）。
- `papers.json`：原始数据，每篇论文一条记录（标题、作者、会议、年份、论文类型、链接、主题、获奖、中英文简介和标签），可以下载后自己使用。
- `emb/`：搜索向量和相关论文列表，由 GitHub Actions 根据 `papers.json` 生成（`tools/embed.mjs`）。
- `topics/` 和 `sitemap.xml`：每个主题一个静态网页，列出该主题的论文，由 GitHub Actions 生成（`tools/pages.mjs`），方便搜索引擎读取。
- `vendor/`：语义搜索用的模型和在浏览器里运行模型的代码，由 GitHub Actions 复制进来（`tools/vendor.mjs`），网站不依赖其他服务器。

发现链接错误、漏掉的论文或和原文不符的简介，欢迎提 issue。

### 如何引用

感谢你的访问！希望这份清单能对你的研究有所帮助。如果它帮到了你，恳请在你的研究中引用，衷心感谢：

Zhang, Y. (2026). *AI/CS + Edu Papers: A Bilingual List of Education Papers from AI and CS Venues*. Zenodo. https://doi.org/10.5281/zenodo.25547801

```bibtex
@misc{zhang2026aicsedupapers,
  author    = {Zhang, Ying},
  title     = {{AI/CS + Edu Papers}: A Bilingual List of Education Papers from {AI} and {CS} Venues},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25547801},
  url       = {https://doi.org/10.5281/zenodo.25547801}
}
```

这个 DOI 始终指向最新版本。GitHub 页面右侧的 “Cite this repository” 按钮也会给出同样的引用信息。

### 许可证

论文清单、简介和网站采用 [CC BY 4.0](LICENSE) 许可：可以使用和改编，但需要注明出处。`vendor/` 里的文件是第三方代码和模型，沿用各自的许可证（Transformers.js：Apache 2.0；bge-small-en-v1.5：MIT）。
