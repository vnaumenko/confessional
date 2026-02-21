import { useEffect, useState } from 'react'

const themeParamsToCssVariables = (themeParams: Record<string, string>) => {
  return Object.entries(themeParams).reduce(
    (acc, [key, value]) => {
      acc[`--${key}`] = value
      return acc
    },
    {} as Record<string, string>,
  )
}

export const useCssVariables = () => {
  const [cssVariables, setCssVariables] = useState<Record<string, string>>({})

  // useEffect(() => {
  //   if (typeof window === "undefined") return;

  //   console.log(retrieveLaunchParams());

  //   setCssVariables(
  //     themeParamsToCssVariables(retrieveLaunchParams()?.tgWebAppThemeParams)
  //   );
  // }, []);

  return cssVariables
}
