import React, { useEffect, useState, useRef } from 'react';
import { View } from 'react-native';
import { useApp } from '../lib/store';
import { AlertLine, Canvas, FButton, FText, Tabs, useDesign } from '../components/figma';
export default function ApiScreen() {
    const { t, profile } = useApp();
    const d = useDesign();
    const [quote, setQuote] = useState(''), [author, setAuthor] = useState(''), [loading, setLoading] = useState(false), [error, setError] = useState(false);
    const request = useRef<AbortController | null>(null);
    const fetchQuote = async () => {
        if (request.current)
            return;
        const controller = new AbortController();
        request.current = controller;
        setLoading(true);
        setError(false);
        const timer = setTimeout(() => controller.abort(), 12000);
        try {
            const response = await fetch('https://dummyjson.com/quotes/random', { signal: controller.signal });
            if (!response.ok)
                throw Error('HTTP error');
            const data = await response.json();
            if (typeof data.quote !== 'string' || typeof data.author !== 'string')
                throw Error('Invalid response');
            setQuote(data.quote);
            setAuthor(data.author);
        }
        catch {
            setError(true);
        }
        finally {
            clearTimeout(timer);
            request.current = null;
            setLoading(false);
        }
    };
    useEffect(() => { fetchQuote(); return () => { request.current?.abort(); }; }, []);
    const english = profile.prefs.language === 'en';
    return <Canvas style={{ paddingTop: d.px(36), paddingHorizontal: d.px(28) }}>
  <FText size={24} weight="700">{english ? 'External API Integration' : t('inspiration')}</FText>
  <View style={{ marginTop: d.px(30), width: '100%', minHeight: d.px(150), paddingHorizontal: d.px(30), paddingTop: d.px(31), paddingBottom: d.px(23), borderWidth: 1, borderColor: d.lightBorder, borderRadius: d.px(12), backgroundColor: d.dark ? d.pink : '#F5EFEF' }}>
   <FText size={20} weight="700">{english ? 'Daily Inspiration' : t('inspiration')}</FText>
   <FText mono size={14} color={d.muted} style={{ marginTop: d.px(15) }}>{quote || (loading ? t('loading') : english ? 'Your daily quote will appear here.' : t('quoteHint'))}</FText>
   {!!author && <FText size={12} color={d.muted} style={{ marginTop: d.px(8) }}>— {author}</FText>}
   <FText color={d.muted} size={12} style={{ marginTop: d.px(17) }}>{t('source')}</FText>
  </View>
  <View style={{ marginTop: d.px(18), width: d.px(172), alignSelf: 'flex-start' }}><FButton label={'↻ ' + (english ? 'Refresh Quote' : t('refreshQuote'))} accessibilityLabel={t('refreshQuote')} size={14} radius={10} onPress={fetchQuote} busy={loading}/></View>
  {error && <View style={{ width: '100%' }}><AlertLine message={t('quoteError')} error/></View>}
  <Tabs style={{ marginTop: d.px(37), width: '100%' }}/>
 </Canvas>;
}
