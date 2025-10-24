const form = document.getElementById('bookmarkForm');
const siteNameInput = document.getElementById('siteName');
const siteUrlInput = document.getElementById('siteUrl');
const listEl = document.getElementById('bookmarksList');

function validURL(str){
  try {
    const url = new URL(str);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch(e){
    return false;
  }
}

function getBookmarks(){
  const data = localStorage.getItem('bookmarks_v1');
  return data ? JSON.parse(data) : [];
}
function saveBookmarks(arr){
  localStorage.setItem('bookmarks_v1', JSON.stringify(arr));
}

function render(){
  const bookmarks = getBookmarks();
  listEl.innerHTML = '';
  if(bookmarks.length === 0){
    listEl.innerHTML = '<tr><td colspan="4" style="padding:18px 14px;text-align:center;color:#666;">No bookmarks yet</td></tr>';
    return;
  }
  bookmarks.forEach((b, i) => {
    const tr = document.createElement('tr');

    const idxTd = document.createElement('td');
    idxTd.textContent = i + 1;

    const nameTd = document.createElement('td');
    const title = document.createElement('strong');
    title.textContent = b.name;
    const small = document.createElement('small');
    small.style.color = '#666';
    small.textContent = b.url;
    nameTd.appendChild(title);
    nameTd.appendChild(document.createElement('br'));
    nameTd.appendChild(small);

    const visitTd = document.createElement('td');
    const visitBtn = document.createElement('a');
    visitBtn.className = 'btn visit';
    visitBtn.textContent = 'Visit';
    visitBtn.href = b.url;
    visitBtn.target = '_blank';
    visitTd.appendChild(visitBtn);

    const delTd = document.createElement('td');
    const delBtn = document.createElement('button');
    delBtn.className = 'btn del';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      if(confirm('Delete this bookmark?')) {
        deleteBookmark(i);
      }
    });
    delTd.appendChild(delBtn);

    tr.appendChild(idxTd);
    tr.appendChild(nameTd);
    tr.appendChild(visitTd);
    tr.appendChild(delTd);

    listEl.appendChild(tr);
  });
}

function addBookmark(name, url){
  const bookmarks = getBookmarks();
  if(bookmarks.some(b => b.url === url)){
    alert('This URL is already bookmarked.');
    return false;
  }
  bookmarks.push({name, url});
  saveBookmarks(bookmarks);
  render();
  return true;
}

function deleteBookmark(index){
  const bookmarks = getBookmarks();
  bookmarks.splice(index, 1);
  saveBookmarks(bookmarks);
  render();
}

function normalizeUrl(input){
  let v = input.trim();
  if(!/^https?:\/\//i.test(v)){
    v = 'https://' + v;
  }
  return v;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = siteNameInput.value.trim();
  let url = siteUrlInput.value.trim();
  if(!name || !url){
    alert('Please fill both fields.');
    return;
  }
  url = normalizeUrl(url);
  if(!validURL(url)){
    alert('Please enter a valid URL.');
    return;
  }
  const ok = addBookmark(name, url);
  if(ok){
    siteNameInput.value = '';
    siteUrlInput.value = '';
    siteNameInput.focus();
  }
});

render();