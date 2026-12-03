import { useState, useEffect } from "react";
import useSWR from "swr";

// 1. useOnlineStatus hook
// This hook tracks user's network status
export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
    }
    function handleOffline() {
      setIsOnline(false);
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}

// 2. useWindowSize
// This hook manages browser resizing,
// instead of setting up window.addEventListener('resize')
// in every layout component
export function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
}

// 3. useForm

export function useForm(initialValues = {}) {
  const [values, setValues] = useState(initialValues);

  function handleChange(e) {
    const { name, value } = e.target;

    setValues({
      ...values,
      [name]: value, // Dynamically update the specific field by its 'name' attr.
    });
  }

  function resetForm() {
    setValues(initialValues);
  }

  //   returns an object
  return {
    values,
    handleChange,
    resetForm,
  };
}

// 4. useFetch

export function useFetch(url) {
  const [result, setResult] = useState({
    url: null,
    settled: false,
    data: null,
    error: null,
  });

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const data = await response.json();

        if (!ignore) {
          setResult({ url, settled: true, data, error: null });
        }
      } catch (err) {
        if (!ignore) {
          setResult({
            url,
            settled: true,
            data: null,
            error: err instanceof Error ? err.message : String(err),
          });
        }
      }
    }

    fetchData();

    return () => {
      ignore = true;
    };
  }, [url]);

  const loading = !result.settled || result.url !== url;

  return {
    loading,
    data: result.data,
    error: loading ? null : result.error,
  };
}

// 5. useFetch with useSWR
export function useFetchSWR(url) {
  const fetcher = (url) => fetch(url).then((res) => res.json());
  const endpoint = url;
  const { data, error } = useSWR(endpoint, fetcher);

  return {
    data,
    loading: !data && !error,
    error,
  };
}

// 6. useTime
export function useTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return time;
}

// 7. useScrollSpy
// -- tracking the active section on scroll
// -- uses IntersectionObserver API to identify visible section 'id'
// @params: sectionIds - list of IDs to monitor
// @return: string - id of the currently active section
export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const options = {
      root: null, // browser viewport; default
      rootMargin: "-40% 0px -55% 0px", // root's bounding box
      scrollMargin: 0, // scroll container clipping rectangle
      threshold: 0, // % visibility at which to invoke callback
      delay: 0, // min delay between notifications
      trackVisibility: true, // whether to track target visibility
    };

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting())
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

      if (visible) setActiveId(visible.target.id);
    }, options);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      observer.observe(el);
    });

    // stop observer on unmount
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
