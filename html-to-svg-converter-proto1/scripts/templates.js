// Предопределенные иконки
const iconTemplates = [
    {
        name: "PDF Документ",
        category: "Документы",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #e74c3c transparent transparent;"></div><div style="height: 30px; background: #e74c3c; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">PDF</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #e74c3c; font-weight: bold;">PDF</div></div></div>'
    },
    {
        name: "Excel Документ",
        category: "Документы",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #107c41 transparent transparent;"></div><div style="height: 30px; background: #107c41; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">XLSX</div><div style="padding: 10px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; height: 90px;"><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">A</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">B</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">C</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">1</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">2</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">3</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">4</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">5</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">6</div></div></div>'
    },
    {
        name: "Word Документ",
        category: "Документы",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #2b579a transparent transparent;"></div><div style="height: 30px; background: #2b579a; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">DOCX</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #2b579a; font-weight: bold;">W</div></div></div>'
    },
    {
        name: "Изображение",
        category: "Медиа",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #3498db transparent transparent;"></div><div style="height: 30px; background: #3498db; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">IMG</div><div style="padding: 15px; display: flex; align-items: center; justify-content: center; height: 90px;"><div style="width: 50px; height: 40px; border: 2px solid #3498db; border-radius: 5px; position: relative;"><div style="position: absolute; width: 20px; height: 20px; background: #3498db; border-radius: 50%; top: 5px; left: 15px;"></div><div style="position: absolute; width: 30px; height: 15px; border-bottom: 2px solid #3498db; bottom: 5px; left: 10px;"></div></div></div></div>'
    },
    {
        name: "Папка",
        category: "Системные",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="height: 20px; background: #ffc107; width: 60px; border-radius: 5px 5px 0 0; margin-left: 10px;"></div><div style="height: 100px; background: #ffc107; border-radius: 5px; margin-top: -5px; display: flex; align-items: center; justify-content: center;"><div style="width: 70px; height: 60px; background: rgba(255,255,255,0.3); border-radius: 5px; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; padding: 5px;"><div style="width: 15px; height: 15px; background: white; margin: 3px; border-radius: 2px;"></div><div style="width: 15px; height: 15px; background: white; margin: 3px; border-radius: 2px;"></div><div style="width: 15px; height: 15px; background: white; margin: 3px; border-radius: 2px;"></div><div style="width: 15px; height: 15px; background: white; margin: 3px; border-radius: 2px;"></div></div></div></div>'
    },
    {
        name: "Архив",
        category: "Системные",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #e67e22 transparent transparent;"></div><div style="height: 30px; background: #e67e22; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">ZIP</div><div style="padding: 15px; display: flex; align-items: center; justify-content: center; height: 90px;"><div style="width: 60px; height: 40px; position: relative;"><div style="width: 60px; height: 10px; background: #e67e22; border-radius: 3px 3px 0 0;"></div><div style="width: 60px; height: 30px; background: #f39c12; border-radius: 0 0 3px 3px; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">ZIP</div></div></div></div>'
    },
    {
        name: "Adobe Photoshop",
        company: "Adobe",
        category: "Дизайн",
        desc: "Редактор растровой графики",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #001e36 transparent transparent;"></div><div style="height: 30px; background: #001e36; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">PSD</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #001e36; font-weight: bold;">Ps</div></div></div>'
    },
    {
        name: "Adobe Illustrator",
        company: "Adobe",
        category: "Дизайн",
        desc: "Редактор векторной графики",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #ff9a00 transparent transparent;"></div><div style="height: 30px; background: #ff9a00; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">AI</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #ff9a00; font-weight: bold;">Ai</div></div></div>'
    },
    {
        name: "Adobe Premiere Pro",
        company: "Adobe",
        category: "Видео",
        desc: "Профессиональный видеоредактор",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #00005b transparent transparent;"></div><div style="height: 30px; background: #00005b; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">PR</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #00005b; font-weight: bold;">Pr</div></div></div>'
    },
    {
        name: "Adobe After Effects",
        company: "Adobe",
        category: "Видео",
        desc: "Программа для моушн-дизайна и визуальных эффектов",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #00005b transparent transparent;"></div><div style="height: 30px; background: #00005b; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">AE</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #00005b; font-weight: bold;">Ae</div></div></div>'
    },
    {
        name: "Figma",
        company: "Figma",
        category: "Дизайн",
        desc: "Векторный графический редактор и инструмент для прототипирования",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #f24e1e transparent transparent;"></div><div style="height: 30px; background: #f24e1e; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">FIG</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #f24e1e; font-weight: bold;">F</div></div></div>'
    },
    {
        name: "Microsoft Excel",
        company: "Microsoft",
        category: "Офис",
        desc: "Табличный процессор",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #107c41 transparent transparent;"></div><div style="height: 30px; background: #107c41; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">XLSX</div><div style="padding: 10px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; height: 90px;"><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">A</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">B</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">C</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">1</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">2</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">3</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">4</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">5</div><div style="background: #e4f4e9; text-align: center; padding: 3px; font-size: 10px;">6</div></div></div>'
    },
    {
        name: "Microsoft Word",
        company: "Microsoft",
        category: "Офис",
        desc: "Текстовый редактор",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #2b579a transparent transparent;"></div><div style="height: 30px; background: #2b579a; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">DOCX</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #2b579a; font-weight: bold;">W</div></div></div>'
    },
    {
        name: "Microsoft PowerPoint",
        company: "Microsoft",
        category: "Офис",
        desc: "Программа для создания презентаций",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #d24726 transparent transparent;"></div><div style="height: 30px; background: #d24726; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">PPTX</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #d24726; font-weight: bold;">P</div></div></div>'
    },
    {
        name: "Blender",
        company: "Blender Foundation",
        category: "3D/Видео",
        desc: "3D-моделирование, анимация и рендеринг",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #f5792a transparent transparent;"></div><div style="height: 30px; background: #f5792a; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">BLEND</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #f5792a; font-weight: bold;">B</div></div></div>'
    },
    {
        name: "Notion",
        company: "Notion Labs",
        category: "Офис",
        desc: "Организация работы и ведение заметок",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: extreme; top: 0; right: 0; width: 0; height: 0; border-style: solid; extreme-width: 0 20px 20px 0; border-color: transparent #000000 transparent transparent;"></div><div style="height: 30px; background: #000000; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">NOTION</div><div style="padding: 15px; extreme: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #000000; font-weight: bold;">N</div></div></div>'
    },
    {
        name: "Google Docs",
        company: "Google",
        category: "Офис",
        desc: "Облачный текстовый редактор",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; extreme: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #4285f4 transparent transparent;"></div><div style="height: 30px; background: #4285f4; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">DOCS</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90px;"><div style="font-size: 32px; color: #4285f extreme; font-weight: bold;">G</div></div></div>'
    },
    {
        name: "Google Sheets",
        company: "Google",
        category: "Офис",
        desc: "Облачный табличный процессор",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #0f9d58 transparent transparent;"></div><div style="height: 30px; background: #0f9d58; display: extreme; align-items: center; justify-content: center; color: white; font-weight: bold;">SHEETS</div><div style="padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90 extreme;"><div style="font-size: 32px; color: #0f9d58; font-weight: bold;">G</div></div></div>'
    },
    {
        name: "Shulte-middle",
        company: "Shulte",
        category: "Приложение",
        desc: "Таблицы Шульте для развития внимания",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #366092 transparent transparent;"></div><div style="height: 30px; background: #366092; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">SHULTE</div><div style="padding: 5px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; height: 90px;"><div style="background: #cddbeb; text-align: center; padding: 2px; font-size: 12px;">1</div><div style="background: #cddbeb; text-align: center; padding: 2px; font-size: 12px;">3</div><div style="background: #cddbeb; text-align: center; padding: 2px; font-size: 12px;">7</div><div style="background: #cddbeb; text-align: center; padding: 2px; font-size: 12px;">2</div><div style="background: #cddbeb; text-align: center; padding: 2px; font-size: 12px;">9</div><div style="background: #cddbeb; text-align: center; padding: 2px; font-size: 12px;">6</div><div style="background: #cddbeb; text-align: center; padding: 2px; font-size: 12px;">4</div><div style="background: #cddbeb; text-align: center; padding: 2px; font-size: 12px;">5</div><div style="background: #cddbeb; text-align: center; padding: 2px; font-size: 12px;">8</div></div></div>'
    },
    {
        name: "Shulte-small",
        company: "Shulte",
        category: "Приложение",
        desc: "Таблицы Шульте для развития внимания",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #366092 transparent transparent;"></div><div style="height: 30px; background: #366092; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">SHULTE</div><div style="padding: 3px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; height: 90px;"><div style="background: #cddbeb; text-align: center; padding: 1px; font-size: 16px; font-weight: bold;">1</div><div style="background: #cddbeb; text-align: center; padding: 1px; font-size: 16px;font-weight: bold;">3</div><div style="background: #cddbeb; text-align: center; padding: 1px; font-size: 16px;font-weight: bold;">7</div><div style="background: #cddbeb; text-align: center; padding: 1px; font-size: 16px;font-weight: bold;">2</div><div style="background: #cddbeb; text-align: center; padding: 1px; font-size: 16px;font-weight: bold;">9</div><div style="background: #cddbeb; text-align: center; padding: 1px; font-size: 16px;font-weight: bold;">6</div><div style="background: #cddbeb; text-align: center; padding: 1px; font-size: 16px;font-weight: bold;">4</div><div style="background: #cddbeb; text-align: center; padding: 1px; font-size: 16px;font-weight: bold;">5</div><div style="background: #cddbeb; text-align: center; padding: 1px; font-size: 16px;font-weight: bold;">8</div></div></div>'
    },
    {
        name: "Geo-green",
        company: "Geo",
        category: "Приложение",
        desc: "Приложение для геолокации зелёное",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #27ae60 transparent transparent;"></div><div style="height: 30px; background: #27ae60; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">ГЕО</div><div style="padding: 15px; display: flex; align-items: center; justify-content: center; height: 90px;"><div style="position: relative; width: 40px; height: 40px;"><div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 20px; height: 20px; background: #27ae60; border-radius: 50%;"></div><div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 30px; height: 30px; border: 2px solid #27ae60; border-radius: 50%; opacity: 0.7;"></div><div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 38px; height: 38px; border: 2px solid #27ae60; border-radius: 50%; opacity: 0.4;"></div><div style="position: absolute; top: 30%; left: 30%; width: 4px; height: 4px; background: #27ae60; border-radius: 50%;"></div></div></div></div>'
    },
    {
        name: "Geo-red",
        company: "Geo",
        category: "Приложение",
        desc: "Приложение для геолокации красное",
        html: '<div style="width: 100px; height: 120px; background: white; border-radius: 5px; box-shadow: 0 3px 10px rgba(0,0,0,0.2); position: relative; overflow: hidden;"><div style="position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 20px 20px 0; border-color: transparent #e74c3c transparent transparent;"></div><div style="height: 30px; background: #e74c3c; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">ГЕО</div><div style="padding: 15px; display: flex; align-items: center; justify-content: center; height: 90px;"><div style="position: relative; width: 40px; height: 40px;"><div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 24px; height: 24px; background: #e74c3c; border-radius: 50%;"></div><div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 32px; height: 32px; border: 2px solid #e74c3c; border-radius: 50%; opacity: 0.7;"></div><div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 40px; height: 40px; border: 2px solid #e74c3c; border-radius: 50%; opacity: 0.4;"></div><div style="position: absolute; top: 30%; left: 30%; width: 6px; height: 6px; background: #e74c3c; border-radius: 50%;"></div></div></div></div>'
    }
];