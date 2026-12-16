import { Link } from 'react-router-dom';
import PageHeading from '../components/PageHeading.jsx';

export default function NotFound({ title = 'Page not found', description = 'The page you are looking for does not exist.' }) {
  return (
    <div className="form-page">
      <PageHeading title={title} description={description} />
      <Link className="button primary-button" to="/">Back to students</Link>
    </div>
  );
}
