const { useState, useEffect, useRef } = React;

const HtmlToSvgConverter = () => {
    const [htmlCode, setHtmlCode] = useState(iconTemplates[0].html);
    const [scale, setScale] = useState(1);
    const [width, setWidth] = useState(300);
    const [height, setHeight] = useState(200);
    const [svgData, setSvgData] = useState('');
    const [activeCategory, setActiveCategory] = useState('Все');
    const previewRef = useRef(null);

    // Получить все уникальные категории
    const categories = ['Все', ...new Set(iconTemplates.map(template => template.category))];

    // Отфильтровать шаблоны по категории
    const filteredTemplates = activeCategory === 'Все'
        ? iconTemplates
        : iconTemplates.filter(template => template.category === activeCategory);

    // Функция для преобразования HTML в SVG
    const convertToSvg = () => {
        if (!previewRef.current) return;

        const node = previewRef.current;

        // Используем dom-to-image для преобразования
        domtoimage.toSvg(node, {
            width: width,
            height: height,
            style: {
                transform: `scale(${scale})`,
                transformOrigin: 'top left'
            }
        })
            .then(function (dataUrl) {
                setSvgData(dataUrl);
            })
            .catch(function (error) {
                console.error('Ошибка преобразования:', error);
                alert('Произошла ошибка при преобразовании. Убедитесь, что HTML код корректен.');
            });
    };

    // Функция для загрузки SVG
    const downloadSvg = () => {
        if (!svgData) return;

        const link = document.createElement('a');
        link.download = 'converted-image.svg';
        link.href = svgData;
        link.click();
    };

    // Использование шаблона
    const useTemplate = (templateHtml) => {
        setHtmlCode(templateHtml);
    };

    // Эффект для преобразования при изменении параметров
    useEffect(() => {
        const timer = setTimeout(() => {
            convertToSvg();
        }, 500);
        return () => clearTimeout(timer);
    }, [htmlCode, scale, width, height]);
    return (
        <div className="container">
            <header>
                <h1>HTML to SVG Converter</h1>
                <p className="app-description">
                    Редактируйте HTML в левой панели и просматривайте результат преобразования в SVG в правой панели.
                    Настройте параметры и экспортируйте результат.
                </p>
            </header>

            <div className="main-content">
                <div className="editor-panel">
                    <div className="panel-header">
                        <span>Редактор HTML</span>
                    </div>
                    <textarea
                        className="html-editor"
                        value={htmlCode}
                        onChange={(e) => setHtmlCode(e.target.value)}
                        spellCheck="false"
                    />
                </div>

                <div className="preview-panel">
                    <div className="panel-header">
                        <span>Предпросмотр SVG</span>
                        <span>Масштаб: {scale}x</span>
                    </div>
                    <div className="preview-content">
                        <div
                            ref={previewRef}
                            dangerouslySetInnerHTML={{ __html: htmlCode }}
                            style={{
                                transform: `scale(${scale})`,
                                transformOrigin: 'top left'
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="controls">
                <div className="control-group">
                    <div className="control-item">
                        <label>Масштаб</label>
                        <input
                            type="range"
                            min="0.1"
                            max="3"
                            step="0.1"
                            value={scale}
                            onChange={(e) => setScale(parseFloat(e.target.value))}
                        />
                    </div>
                    <div className="control-item">
                        <label>Ширина (px)</label>
                        <input
                            type="number"
                            value={width}
                            onChange={(e) => setWidth(parseInt(e.target.value))}
                            min="10"
                            max="2000"
                        />
                    </div>
                    <div className="control-item">
                        <label>Высота (px)</label>
                        <input
                            type="number"
                            value={height}
                            onChange={(e) => setHeight(parseInt(e.target.value))}
                            min="10"
                            max="2000"
                        />
                    </div>
                </div>

                <button className="download-btn" onClick={downloadSvg}>
                    Скачать SVG
                </button>

                <h3 style={{ marginTop: '20px', marginBottom: '10px' }}>Выберите шаблон иконки:</h3>

                <div className="filter-controls">
                    {categories.map(category => (
                        <button
                            key={category}
                            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="templates">
                    {filteredTemplates.map((template, index) => (
                        <div
                            key={index}
                            className="template"
                            onClick={() => useTemplate(template.html)}
                        >
                            <div
                                className="template-preview"
                                dangerouslySetInnerHTML={{ __html: template.html }}
                            />
                            <div className="template-name">{template.name}</div>
                            {template.desc && (
                                <div className="template-desc">{template.desc}</div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

ReactDOM.render(<HtmlToSvgConverter />, document.getElementById('root'));