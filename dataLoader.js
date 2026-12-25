async function loadData(url) {
  const state = {
    data: [],
    isLoading: true,
    error: null,
  };

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }

    state.data = await response.json();
  } catch (err) {
    state.error = err;
  } finally {
    state.isLoading = false;
  }

  return state;
}

module.exports = { loadData };